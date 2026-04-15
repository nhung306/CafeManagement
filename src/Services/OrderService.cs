using CafeProject.Database;
using CafeProject.Model;
using Dapper;

namespace CafeProject.Services
{
    public class OrderService
    {
        private readonly FakeDb _db;

        public OrderService(FakeDb db)
        {
            _db = db;
        }

        public async Task Create(Order order)
        {
            order.Id = _db.Orders.Any() ? _db.Orders.Max(o => o.Id) + 1 : 1;
            order.CreatedAt = DateTime.Now;
            _db.Orders.Add(order);

            // Update stock
            foreach (var item in order.Items)
            {
                var product = _db.Products.FirstOrDefault(p => p.Id == item.ProductId);
                if (product != null)
                {
                    product.Stock -= item.Quantity;
                }
            }

            await Task.CompletedTask;
        }
    }
}
