using System.ComponentModel.DataAnnotations;

namespace TaskFlow.Api.DTOs;

public class CreateTaskDto
{
    [Required(ErrorMessage = "Naziv zadatka je obavezan.")]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Opis zadatka je obavezan.")]
    public string Description { get; set; } = string.Empty;

    public string Status { get; set; } = "ToDo";
    public string Priority { get; set; } = "Medium";
    public DateTime? DueDate { get; set; }
    public int? AssignedUserId { get; set; }
}

public class UpdateTaskDto
{
    [Required(ErrorMessage = "Naziv zadatka je obavezan.")]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Opis zadatka je obavezan.")]
    public string Description { get; set; } = string.Empty;

    [Required]
    public string Status { get; set; } = "ToDo";

    [Required]
    public string Priority { get; set; } = "Medium";

    public DateTime? DueDate { get; set; }
    public int? AssignedUserId { get; set; }
}

public class TaskResponseDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string Priority { get; set; } = string.Empty;
    public DateTime? DueDate { get; set; }
    public int? AssignedUserId { get; set; }
    public string? AssignedUserName { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class ActivityLogResponseDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string UserRole { get; set; } = string.Empty;
    public int? TaskId { get; set; }
    public string TaskTitle { get; set; } = string.Empty;
    public string Action { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}