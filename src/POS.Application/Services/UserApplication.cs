using System.Security.Claims;
using System.Text;
using AutoMapper;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using POS.Application.Commons.Bases;
using POS.Application.Dtos.Request;
using POS.Application.Interfaces;
using POS.Application.Validators.User;
using POS.Domain.Entities;
using POS.Infrastructure.Persistences.Interfaces;
using POS.Utilities.Static;
using BC = BCrypt.Net.BCrypt;

namespace POS.Application.Services;

public class UserApplication : IUserApplication
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IConfiguration _configuration;
    private readonly UserValidator _validationRules;

    public UserApplication(IUnitOfWork unitOfWork, IMapper mapper, IConfiguration configuration, UserValidator validationRules)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _configuration = configuration;
        _validationRules = validationRules;
    }

    public async Task<BaseResponse<bool>> RegisterUser(UserRequestDto requestDto)
    {
        var response = new BaseResponse<bool>();

        // 1. Revisar la hoja
        var validationResult = await _validationRules.ValidateAsync(requestDto);

        if (!validationResult.IsValid)
        {
            // La contraseña escrita no debe regresar en la respuesta
              validationResult.Errors.ForEach(x =>
            {
                x.AttemptedValue = null;
                x.FormattedMessagePlaceholderValues?.Remove("PropertyValue");
            });

            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_VALIDATE;
            response.Errors = validationResult.Errors;
            return response;
        }

        // 2. Ver si ya existe
        var account = await _unitOfWork.User.AccountByUserName(requestDto.UserName!);

        if (account is not null)
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_EXISTS;
            return response;
        }

        // 3. Guardar, con la contraseña protegida
        var user = _mapper.Map<User>(requestDto);
        user.Password = BC.HashPassword(requestDto.Password);
        response.Data = await _unitOfWork.User.RegisterAsync(user);

        // 4. Responder
        response.IsSuccess = response.Data;
        response.Message = response.Data ? ReplyMessage.MESSAGE_SAVE : ReplyMessage.MESSAGE_FAILED;

        return response;
    }

    public async Task<BaseResponse<string>> GenerateToken(TokenRequestDto requestDto)
    {
        var response = new BaseResponse<string>
        {
            IsSuccess = false,
            Message = ReplyMessage.MESSAGE_TOKEN_ERROR
        };

        if (string.IsNullOrEmpty(requestDto.UserName) || string.IsNullOrEmpty(requestDto.Password))
        {
            return response;
        }

        // 1. Ver si existe y está activo
        var account = await _unitOfWork.User.AccountByUserName(requestDto.UserName);

        if (account is null || account.State != (int)StateTypes.Active)
        {
            return response;
        }

        // 2. Ver si la contraseña es correcta
        if (!BC.Verify(requestDto.Password, account.Password))
        {
            return response;
        }

        // 3. Entregar el gafete
        response.IsSuccess = true;
        response.Data = CreateToken(account);
        response.Message = ReplyMessage.MESSAGE_TOKEN;

        return response;
    }

    private string CreateToken(User user)
    {
        var secret = _configuration["Jwt:Secret"]
            ?? throw new InvalidOperationException("Falta configurar Jwt:Secret en los User Secrets.");

        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));

        var claims = new List<Claim>
        {
            new(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new(JwtRegisteredClaimNames.UniqueName, user.UserName!),
            new(JwtRegisteredClaimNames.Email, user.Email ?? string.Empty),
            new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var descriptor = new SecurityTokenDescriptor
        {
            Issuer = _configuration["Jwt:Issuer"],
            Audience = _configuration["Jwt:Audience"],
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddHours(int.Parse(_configuration["Jwt:ExpiresHours"]!)),
            SigningCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256)
        };

        return new JsonWebTokenHandler().CreateToken(descriptor);
    }
}