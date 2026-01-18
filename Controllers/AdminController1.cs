using Microsoft.AspNetCore.Mvc;

namespace project_web_.Controllers
{
    public class AdminController1 : Controller
    {
        public IActionResult signin()
        {
            return View();
        }
        public IActionResult signup()
        {
            return View();
        }
        public IActionResult profile()
        {
            return View();
        }
    }
}
