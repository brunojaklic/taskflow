using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Api.Data;
using TaskFlow.Api.DTOs;

namespace TaskFlow.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class LogsController : ControllerBase
{
    private readonly AppDbContext _context;

    public LogsController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/logs
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ActivityLogResponseDto>>> GetLogs()
    {
        var logs = await _context.ActivityLogs
            .Include(l => l.User)
            .Include(l => l.Task)
            .OrderByDescending(l => l.CreatedAt)
            .Select(l => new ActivityLogResponseDto
            {
                Id = l.Id,
                UserId = l.UserId,
                UserName = l.User.FullName,
                UserRole = l.User.Role,
                TaskId = l.TaskId,
                TaskTitle = l.Task != null ? l.Task.Title : "(Obrisan zadatak)",
                Action = l.Action,
                CreatedAt = l.CreatedAt
            })
            .ToListAsync();

        return Ok(logs);
    }
}