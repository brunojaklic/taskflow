using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Api.Data;
using TaskFlow.Api.DTOs;
using TaskFlow.Api.Models;

namespace TaskFlow.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TasksController : ControllerBase
{
    private static readonly string[] AllowedStatuses = { "ToDo", "InProgress", "Done" };
    private static readonly string[] AllowedPriorities = { "Low", "Medium", "High" };

    private readonly AppDbContext _context;

    public TasksController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/tasks?status=ToDo&priority=High&search=JWT
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskResponseDto>>> GetTasks(
        [FromQuery] string? status,
        [FromQuery] string? priority,
        [FromQuery] string? search)
    {
        var query = _context.Tasks
            .Include(t => t.AssignedUser)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(t => t.Status == status);
        }

        if (!string.IsNullOrWhiteSpace(priority))
        {
            query = query.Where(t => t.Priority == priority);
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLower();
            query = query.Where(t => t.Title.ToLower().Contains(term));
        }

        var taskEntities = await query
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();

        var tasks = taskEntities.Select(MapToDto).ToList();

        return Ok(tasks);
    }

    // GET: api/tasks/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<TaskResponseDto>> GetTaskById(int id)
    {
        var task = await _context.Tasks
            .Include(t => t.AssignedUser)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task is null)
        {
            return NotFound(new { message = $"Zadatak s ID-jem {id} nije pronađen." });
        }

        return Ok(MapToDto(task));
    }

    // POST: api/tasks
    [HttpPost]
    public async Task<ActionResult<TaskResponseDto>> CreateTask([FromBody] CreateTaskDto dto)
    {
        if (!AllowedStatuses.Contains(dto.Status))
        {
            return BadRequest(new { message = "Status mora biti jedan od: ToDo, InProgress, Done." });
        }

        if (!AllowedPriorities.Contains(dto.Priority))
        {
            return BadRequest(new { message = "Prioritet mora biti jedan od: Low, Medium, High." });
        }

        if (dto.AssignedUserId.HasValue)
        {
            var assigneeExists = await _context.Users.AnyAsync(u => u.Id == dto.AssignedUserId.Value);
            if (!assigneeExists)
            {
                return BadRequest(new { message = "Dodijeljeni korisnik ne postoji." });
            }
        }

        var currentUserId = GetCurrentUserId();

        var task = new TaskItem
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Status = dto.Status,
            Priority = dto.Priority,
            DueDate = dto.DueDate?.Date,
            AssignedUserId = dto.AssignedUserId,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        _context.ActivityLogs.Add(new ActivityLog
        {
            UserId = currentUserId,
            TaskId = task.Id,
            Action = $"Kreiranje zadatka \"{task.Title}\" (Status: {task.Status})",
            CreatedAt = DateTime.UtcNow
        });
        await _context.SaveChangesAsync();

        await _context.Entry(task).Reference(t => t.AssignedUser).LoadAsync();

        return CreatedAtAction(nameof(GetTaskById), new { id = task.Id }, MapToDto(task));
    }

    // PUT: api/tasks/5
    [HttpPut("{id:int}")]
    public async Task<ActionResult<TaskResponseDto>> UpdateTask(int id, [FromBody] UpdateTaskDto dto)
    {
        if (!AllowedStatuses.Contains(dto.Status))
        {
            return BadRequest(new { message = "Status mora biti jedan od: ToDo, InProgress, Done." });
        }

        if (!AllowedPriorities.Contains(dto.Priority))
        {
            return BadRequest(new { message = "Prioritet mora biti jedan od: Low, Medium, High." });
        }

        var task = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);
        if (task is null)
        {
            return NotFound(new { message = $"Zadatak s ID-jem {id} nije pronađen." });
        }

        if (dto.AssignedUserId.HasValue)
        {
            var assigneeExists = await _context.Users.AnyAsync(u => u.Id == dto.AssignedUserId.Value);
            if (!assigneeExists)
            {
                return BadRequest(new { message = "Dodijeljeni korisnik ne postoji." });
            }
        }

        var oldStatus = task.Status;
        var currentUserId = GetCurrentUserId();

        task.Title = dto.Title.Trim();
        task.Description = dto.Description.Trim();
        task.Status = dto.Status;
        task.Priority = dto.Priority;
        task.DueDate = dto.DueDate?.Date;
        task.AssignedUserId = dto.AssignedUserId;

        var actionText = oldStatus != task.Status
            ? $"Promjena statusa zadatka \"{task.Title}\" ({oldStatus} -> {task.Status})"
            : $"Ažuriranje zadatka \"{task.Title}\" (Status: {task.Status})";

        _context.ActivityLogs.Add(new ActivityLog
        {
            UserId = currentUserId,
            TaskId = task.Id,
            Action = actionText,
            CreatedAt = DateTime.UtcNow
        });

        await _context.SaveChangesAsync();
        await _context.Entry(task).Reference(t => t.AssignedUser).LoadAsync();

        return Ok(MapToDto(task));
    }

    // DELETE: api/tasks/5 (samo za ulogu Admin)
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);
        if (task is null)
        {
            return NotFound(new { message = $"Zadatak s ID-jem {id} nije pronađen." });
        }

        var currentUserId = GetCurrentUserId();
        var deletedTitle = task.Title;

        var relatedLogs = await _context.ActivityLogs
            .Where(l => l.TaskId == id)
            .ToListAsync();

        foreach (var log in relatedLogs)
        {
            log.TaskId = null;
        }

        _context.Tasks.Remove(task);

        _context.ActivityLogs.Add(new ActivityLog
        {
            UserId = currentUserId,
            TaskId = null,
            Action = $"Brisanje zadatka \"{deletedTitle}\"",
            CreatedAt = DateTime.UtcNow
        });

        await _context.SaveChangesAsync();

        return Ok(new { message = $"Zadatak \"{deletedTitle}\" je uspješno obrisan." });
    }

    private int GetCurrentUserId()
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.Parse(userIdClaim!);
    }

    private static TaskResponseDto MapToDto(TaskItem task) => new()
    {
        Id = task.Id,
        Title = task.Title,
        Description = task.Description,
        Status = task.Status,
        Priority = task.Priority,
        DueDate = task.DueDate,
        AssignedUserId = task.AssignedUserId,
        AssignedUserName = task.AssignedUser?.FullName,
        CreatedAt = task.CreatedAt
    };
}