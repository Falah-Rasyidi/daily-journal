using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class JournalController(AppDbContext context) : ControllerBase
    {
        //[HttpGet]
        //public IActionResult GetAllJournals()
        //{
            
        //}

        [HttpPost]
        public IActionResult Create(JournalCreateDto journalCreateDto)
        {
            var user = context.User.FirstOrDefault(user => user.UserID == journalCreateDto.UserID);
            if (user is null)
            {
                return NotFound(new { message = "User not found" });
            }

            var newJournal = new Journal
            {
                JournalName = journalCreateDto.JournalName,
                UserID = journalCreateDto.UserID
            };

            context.Journal.Add(newJournal);
            context.SaveChanges();

            return Ok(new { id = newJournal.JournalID });
        }
    }
}
