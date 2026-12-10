using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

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

        [HttpPatch]
        [Route("{id}")]
        public IActionResult Rename(int id, JournalEditDto journalEditDto)
        {
            Console.WriteLine("journal id: " + id + ", new journal name: " + journalEditDto.JournalName);
            var journal = context.Journal.FirstOrDefault(journal => journal.JournalID == id);
            journal.JournalName = journalEditDto.JournalName;

            context.SaveChanges();

            return Ok();
        }

        [HttpDelete]
        [Route("{id}")]
        public IActionResult Delete(int id)
        {
            Console.WriteLine("THE ID IS " + id);
            context.Journal.Where(journal => journal.JournalID == id).ExecuteDelete();
            context.SaveChanges();

            return Ok();
        }
    }
}
