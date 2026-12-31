using FluentValidation;
using POS.Application.Dtos.Request;

namespace POS.Application.Validators.User;

public class UserValidator : AbstractValidator<UserRequestDto>
{
    public UserValidator()
    {
        RuleFor(x => x.UserName)
            .NotEmpty().WithMessage("El campo Usuario no puede ser vacío.")
            .MaximumLength(50).WithMessage("El campo Usuario no puede tener más de 50 caracteres.");

        RuleFor(x => x.Password)
            .NotEmpty().WithMessage("El campo Contraseña no puede ser vacío.")
            .MinimumLength(8).WithMessage("La contraseña debe tener al menos 8 caracteres.")
            .MaximumLength(50).WithMessage("La contraseña no puede tener más de 50 caracteres.");

        RuleFor(x => x.Email)
            .EmailAddress().WithMessage("El campo Correo no es válido.")
            .When(x => !string.IsNullOrEmpty(x.Email));
    }
}