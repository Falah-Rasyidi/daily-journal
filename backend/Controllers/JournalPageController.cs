using backend.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class JournalPageController : ControllerBase
    {
        [HttpPost]
        public ActionResult Save(JournalPageDto journalPageDto)
        {
            Console.WriteLine(journalPageDto.Date);
            Console.WriteLine(journalPageDto.Title);
            Console.WriteLine(journalPageDto.Body);

            return Ok();
        }
    }
}
