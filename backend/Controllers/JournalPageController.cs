using backend.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class JournalPageController : ControllerBase
    {
        [HttpPost]
        public ActionResult Save(List<JournalPageDto> journalPageDtos)
        {
            foreach (JournalPageDto journalPageDto in journalPageDtos)
            {
                Console.WriteLine(journalPageDto.Date);
                Console.WriteLine(journalPageDto.Title);
                Console.WriteLine(journalPageDto.Body);
            }

            return Ok(new { message = "good job" });
        }
    }
}
