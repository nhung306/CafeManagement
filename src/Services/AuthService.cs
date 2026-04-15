using CafeProject.Database;

namespace CafeProject.Services
{
    public class AuthService
    {
        private readonly FakeDb _db;

        public AuthService(FakeDb db)
        {
            _db = db;
        }

        public async Task<User?> Login(string username, string password)
        {
            return await Task.FromResult(_db.Users.FirstOrDefault(u => u.Username == username && u.Password == password));
        }
    }
}