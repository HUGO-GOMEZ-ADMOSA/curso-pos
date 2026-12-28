using POS.Domain.Entities;
using POS.Utilities.Static;
using AutoMapper;
using POS.Application.Commons.Bases;
using POS.Application.Dtos.Request;
using POS.Application.Dtos.Response;
using POS.Application.Interfaces;
using POS.Application.Validators.Category;
using POS.Infrastructure.Commons.Bases.Request;
using POS.Infrastructure.Commons.Bases.Response;
using POS.Infrastructure.Persistences.Interfaces;

namespace POS.Application.Services;

public class CategoryApplication : ICategoryApplication
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly CategoryValidator _validationRules;

    public CategoryApplication(IUnitOfWork unitOfWork, IMapper mapper, CategoryValidator validationRules)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _validationRules = validationRules;
    }

        public async Task<BaseResponse<BaseEntityResponse<CategoryResponseDto>>> ListCategories(BaseFiltersRequest filters)
    {
        var response = new BaseResponse<BaseEntityResponse<CategoryResponseDto>>();
        var categories = await _unitOfWork.Category.ListCategories(filters);

        if (categories is not null)
        {
            response.IsSuccess = true;
            response.Data = _mapper.Map<BaseEntityResponse<CategoryResponseDto>>(categories);
            response.Message = ReplyMessage.MESSAGE_QUERY;
        }
        else
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_QUERY_EMPTY;
        }

        return response;
    }

        public async Task<BaseResponse<IEnumerable<CategorySelectResponseDto>>> ListSelectCategories()
    {
        var response = new BaseResponse<IEnumerable<CategorySelectResponseDto>>();
        var categories = await _unitOfWork.Category.ListSelectCategories();

        if (categories is not null)
        {
            response.IsSuccess = true;
            response.Data = _mapper.Map<IEnumerable<CategorySelectResponseDto>>(categories);
            response.Message = ReplyMessage.MESSAGE_QUERY;
        }
        else
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_QUERY_EMPTY;
        }

        return response;
    }

        public async Task<BaseResponse<CategoryResponseDto>> CategoryById(int categoryId)
    {
        var response = new BaseResponse<CategoryResponseDto>();
        var category = await _unitOfWork.Category.CategoryById(categoryId);

        if (category is not null)
        {
            response.IsSuccess = true;
            response.Data = _mapper.Map<CategoryResponseDto>(category);
            response.Message = ReplyMessage.MESSAGE_QUERY;
        }
        else
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_QUERY_EMPTY;
        }

        return response;
    }

        public async Task<BaseResponse<bool>> RegisterCategory(CategoryRequestDto requestDto)
    {
        var response = new BaseResponse<bool>();

        // 1. Revisar
        var validationResult = await _validationRules.ValidateAsync(requestDto);

        if (!validationResult.IsValid)
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_VALIDATE;
            response.Errors = validationResult.Errors;
            return response;
        }

        // 2. Guardar
        var category = _mapper.Map<Category>(requestDto);
        response.Data = await _unitOfWork.Category.RegisterCategory(category);

        // 3. Responder
        if (response.Data)
        {
            response.IsSuccess = true;
            response.Message = ReplyMessage.MESSAGE_SAVE;
        }
        else
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_FAILED;
        }

        return response;
    }

        public async Task<BaseResponse<bool>> EditCategory(int categoryId, CategoryRequestDto requestDto)
    {
        var response = new BaseResponse<bool>();

        // 1. Revisar
        var validationResult = await _validationRules.ValidateAsync(requestDto);

        if (!validationResult.IsValid)
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_VALIDATE;
            response.Errors = validationResult.Errors;
            return response;
        }

        // 2. Existe?
        var categoryEdit = await CategoryById(categoryId);

        if (categoryEdit.Data is null)
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_QUERY_EMPTY;
            return response;
        }

        // 3. Guardar los cambios
        var category = _mapper.Map<Category>(requestDto);
        category.CategoryId = categoryId;
        response.Data = await _unitOfWork.Category.EditCategory(category);

        // 4. Responder
        response.IsSuccess = response.Data;
        response.Message = response.Data ? ReplyMessage.MESSAGE_UPDATE : ReplyMessage.MESSAGE_FAILED;

        return response;
    }

    public async Task<BaseResponse<bool>> RemoveCategory(int categoryId)
    {
        var response = new BaseResponse<bool>();

        // 1. Existe?
        var category = await CategoryById(categoryId);

        if (category.Data is null)
        {
            response.IsSuccess = false;
            response.Message = ReplyMessage.MESSAGE_QUERY_EMPTY;
            return response;
        }

        // 2. Eliminar
        response.Data = await _unitOfWork.Category.RemoveCategory(categoryId);

        // 3. Responder
        response.IsSuccess = response.Data;
        response.Message = response.Data ? ReplyMessage.MESSAGE_DELETE : ReplyMessage.MESSAGE_FAILED;

        return response;
    }
}