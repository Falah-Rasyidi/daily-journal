using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("journal/{journalId}/pages")]
    public class JournalPageController(AppDbContext context) : ControllerBase
    {
        [HttpGet]
        public IActionResult GetAll(int journalId)
        {
            var journalPages = context.JournalPage.Where(page => page.JournalID == journalId).ToList();
            var journalPagesList = new List<JournalPageReadDto>();

            foreach (JournalPage page in journalPages)
            {
                var checklistItems = context.ChecklistItem.Where(item => item.JournalPageID == page.JournalPageID).ToList();
                var checklistItemsList = new List<ChecklistItemReadDto>();

                // Prepare checklist item DTOs
                foreach (ChecklistItem checklistItem in checklistItems)
                {
                    checklistItemsList.Add(new ChecklistItemReadDto
                    {
                        JournalPageID = checklistItem.JournalPageID,
                        ChecklistItemID = checklistItem.ChecklistItemID,
                        Checked = checklistItem.Checked,
                        Text = checklistItem.Text,
                    });
                }

                journalPagesList.Add(new JournalPageReadDto
                {
                    JournalPageID = page.JournalPageID,
                    Title = page.Title,
                    Date = page.Date,
                    Body = page.Body,
                    Mood = page.Mood,
                    Checklist = checklistItemsList
                });
            }

            return Ok(journalPagesList);
        }

        [HttpPost]
        public IActionResult Create(int journalId)
        {
            var newPage = new JournalPage
            {
                JournalID = journalId
            };

            context.JournalPage.Add(newPage);
            context.SaveChanges();

            return Ok(new { id = newPage.JournalPageID });
        }

        [HttpDelete]
        [Route("{journalPageId}")]
        public IActionResult Delete(int journalId, int journalPageId)
        {
            // Don't delete remaining entry
            var journalPages = context.JournalPage.Where(page => page.JournalID == journalId).ToList();
            if (journalPages.Count == 1)
            {
                return UnprocessableEntity(new { message = "Cannot delete last entry" });
            }

            context.JournalPage.Where(page => page.JournalPageID == journalPageId).ExecuteDelete();
            context.SaveChanges();

            return Ok();
        }

        [HttpPatch]
        public IActionResult SaveAll(int journalId, List<JournalPageReadDto> journalPagePatchDto)
        {
            foreach (JournalPageReadDto patch in journalPagePatchDto)
            {
                Console.WriteLine(patch.Title);
                Console.WriteLine(patch.Body);
            }

            var existingPage = context.JournalPage.Where(page => page.JournalID == journalId).ToList();
            if (existingPage is null)
            {
                return NotFound("Couldn't find journal");
            }

            foreach (JournalPage page in existingPage)
            {
                var patchedPage = journalPagePatchDto.Find(p => p.JournalPageID == page.JournalPageID);

                page.Title = patchedPage?.Title ?? page.Title;
                page.Date = patchedPage?.Date ?? page.Date;
                page.Body = patchedPage?.Body ?? page.Body;
                page.Mood = patchedPage?.Mood ?? page.Mood;

                if (patchedPage?.Checklist is not null)
                {
                    var checklistItemList = new List<ChecklistItem>();
                    foreach (ChecklistItemReadDto checklistItem in patchedPage.Checklist)
                    {
                        checklistItemList.Add(new ChecklistItem
                        {
                            ChecklistItemID = checklistItem.ChecklistItemID,
                            Checked = checklistItem.Checked,
                            Text = checklistItem.Text,
                            JournalPageID = checklistItem.JournalPageID,
                        });
                    }

                    page.Checklist = checklistItemList;
                }
            }

            context.SaveChanges();

            return Ok();
        }
    }
}
