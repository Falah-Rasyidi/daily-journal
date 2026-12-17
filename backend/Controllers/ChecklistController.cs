using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("pages/{journalPageId}/[controller]")]
    public class ChecklistController(AppDbContext context) : Controller
    {
        [HttpGet]
        public IActionResult GetAll(int journalPageId)
        {
            var checklist = context.ChecklistItem.Where(item => item.JournalPageID == journalPageId).ToList();
            var checklistItemList = new List<ChecklistItemReadDto>();

            foreach (ChecklistItem item in checklist)
            {
                checklistItemList.Add(new ChecklistItemReadDto
                {
                    JournalPageID = journalPageId,
                    ChecklistItemID = item.ChecklistItemID,
                    Checked = item.Checked,
                    Text = item.Text,
                });
            }

            return Ok(checklistItemList);
        }

        [HttpPost]
        public IActionResult Create(int journalPageId)
        {
            var newItem = new ChecklistItem
            {
                JournalPageID = journalPageId,
            };

            context.ChecklistItem.Add(newItem);
            context.SaveChanges();

            return Ok(new { id = newItem.ChecklistItemID });
        }

        [HttpDelete]
        [Route("{id}")]
        public IActionResult Delete(int id)
        {
            context.ChecklistItem.Where(item => item.ChecklistItemID == id).ExecuteDelete();
            context.SaveChanges();

            return Ok();
        }
    }
}
