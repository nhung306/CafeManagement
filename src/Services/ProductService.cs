using CafeProject.Database;
using CafeProject.Model;
using Dapper;

namespace CafeProject.Services
{
    public class ProductService
    {
        private readonly FakeDb _db;

        public ProductService(FakeDb db)
        {
            _db = db;
        }

        public async Task<IEnumerable<Product>> GetAll()
        {
            return await Task.FromResult(_db.Products);
        }

        public async Task Create(Product p)
        {
            p.Id = _db.Products.Max(x => x.Id) + 1;
            _db.Products.Add(p);
            await Task.CompletedTask;
        }
    }
}
