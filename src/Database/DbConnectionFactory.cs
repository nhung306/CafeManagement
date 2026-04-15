using Microsoft.Data.SqlClient;
using System.Data;

namespace CafeProject.Database
{
    public class DbConnectionFactory
    {
        private readonly IConfiguration _config;

        public DbConnectionFactory(IConfiguration config)
        {
            _config = config;
        }

        public IDbConnection Create()
        {
            return new SqlConnection(_config.GetConnectionString("Default"));
        }
    }
}
