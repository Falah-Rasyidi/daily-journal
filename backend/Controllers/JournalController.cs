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
        [HttpGet]
        [Route("{id}")]
        public IActionResult GetAllJournals(int id)
        {
            var journals = context.Journal.Where(journal => journal.UserID == id).ToList();
            var journalsList = new List<JournalReadDto>();
            
            foreach (Journal journal in journals)
            {
                journalsList.Add(new JournalReadDto
                {
                    UserID = journal.UserID,
                    JournalID = journal.JournalID,
                    JournalName = journal.JournalName
                });
            }

            return Ok(journalsList);
        }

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
