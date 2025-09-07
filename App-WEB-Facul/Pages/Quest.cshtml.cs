using App_WEB_Facul.Pages;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Questionando.Pages
{
    public class QuestModel : PageModel
    {
        private readonly ILogger<QuestModel> _logger;

        public QuestModel(ILogger<QuestModel> logger)
        {
            _logger = logger;
        }

        public void OnGet()
        {

        }
    }
}
