using Microsoft.AspNetCore.Mvc;

namespace LiamPortfolio.Controllers
{
    public class ProjectsController : Controller
    {
        public IActionResult Nps() => View();
        public IActionResult FishInSa() => View();
        public IActionResult Logistics() => View();
    }
}
