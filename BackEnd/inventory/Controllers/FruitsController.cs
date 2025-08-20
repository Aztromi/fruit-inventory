using inventory.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Oracle.ManagedDataAccess.Client;
using System.Data;
namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FruitsController : ControllerBase
    {
        private readonly IConfiguration _config;
        public FruitsController(IConfiguration config)
        {
            _config = config;
        }

        [HttpGet]
        public async Task<IActionResult> GetFruits()
        {
            try
            {
                using var conn = new OracleConnection(_config.GetConnectionString("OracleDb"));
                await conn.OpenAsync();
                using var cmd = new OracleCommand("BEGIN :cursor := fruit_pkg.get_fruits; END;", conn);
                cmd.Parameters.Add("cursor", OracleDbType.RefCursor, ParameterDirection.ReturnValue);
                using var reader = await cmd.ExecuteReaderAsync();
                var fruits = new List<object>();
                while (await reader.ReadAsync())
                {
                    fruits.Add(new
                    {
                        Id = reader.GetInt32(0),
                        Name = reader.GetString(1),
                        Type = reader.GetString(2),
                        Price = reader.GetDecimal(3),
                        Stock = reader.GetDecimal(4),
                        LastUpdate = reader.GetDateTime(5)

                    });
                }
                return Ok(fruits);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
        [HttpPost]
        public async Task<IActionResult> AddFruit([FromBody] Fruits fruit)
        {
            try{
                using var conn = new OracleConnection(_config.GetConnectionString("OracleDb"));
                await conn.OpenAsync();

                var cmd = new OracleCommand("BEGIN fruit_pkg.add_fruit(:name, :type, :price, :stock); END;", conn);
                cmd.Parameters.Add(new OracleParameter("name", fruit.Name));
                cmd.Parameters.Add(new OracleParameter("type", fruit.Type));
                cmd.Parameters.Add(new OracleParameter("price", fruit.Price));
                cmd.Parameters.Add(new OracleParameter("stock", fruit.Stock));
                await cmd.ExecuteNonQueryAsync();
                return Ok(new { message = "Fruit added successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateFruit(int id, [FromBody] Fruits fruit)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                using var conn = new OracleConnection(_config.GetConnectionString("OracleDb"));
                await conn.OpenAsync();

                using var cmd = new OracleCommand("BEGIN fruit_pkg.update_fruit(:id, :name, :type, :price); END;", conn);
                cmd.Parameters.Add("id", OracleDbType.Int32).Value = id;
                cmd.Parameters.Add("name", OracleDbType.Varchar2).Value = fruit.Name;
                cmd.Parameters.Add("type", OracleDbType.Varchar2).Value = fruit.Type;
                cmd.Parameters.Add("price", OracleDbType.Decimal).Value = fruit.Price;
                await cmd.ExecuteNonQueryAsync();

                using var cmdStock = new OracleCommand("BEGIN fruit_pkg.update_inventory(:id, :stock); END;", conn);
                cmdStock.Parameters.Add("id", OracleDbType.Int32).Value = id;
                cmdStock.Parameters.Add("stock", OracleDbType.Int32).Value = fruit.Stock;
                await cmdStock.ExecuteNonQueryAsync();
                return Ok(new { message = "Fruit updated successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
    }
}
