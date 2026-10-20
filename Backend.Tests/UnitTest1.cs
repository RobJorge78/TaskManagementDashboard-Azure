
using Xunit;
using backend.Models;
using backend.Data;
using Microsoft.EntityFrameworkCore;

namespace Backend.Tests;

public class TaskTests
{
    // Test 1: Check that a new task stores correct information.
    [Fact]
    public void NewTask_ShouldStoreCorrectInformation()
    {
        var task = new TaskItem
        {
            Id = 1,
            Title = "Finish my project",
            Completed = false
        };

        Assert.Equal(1, task.Id);
        Assert.Equal("Finish my project", task.Title);
        Assert.False(task.Completed);
    }

    // Test 2: Check that a task can be saved and retrieved.
    [Fact]
    public async Task Task_ShouldSaveAndLoadFromDatabase()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        using (var context = new AppDbContext(options))
        {
            var task = new TaskItem
            {
                Title = "Test database task",
                Completed = false
            };

            context.Tasks.Add(task);
            await context.SaveChangesAsync();
        }

        using (var context = new AppDbContext(options))
        {
            var savedTask = await context.Tasks.FirstAsync();

            Assert.Equal("Test database task", savedTask.Title);
            Assert.False(savedTask.Completed);
        }
    }

    // Test 3: Check that changes to a task are saved.
    [Fact]
    public async Task Task_ShouldSaveUpdatedInformation()
    {
        // Create a temporary database.
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        // Create and save a task.
        using (var context = new AppDbContext(options))
        {
            context.Tasks.Add(new TaskItem
            {
                Title = "Original title",
                Completed = false
            });

            await context.SaveChangesAsync();
        }

        // Find the task and update its information.
        using (var context = new AppDbContext(options))
        {
            var task = await context.Tasks.FirstAsync();

            task.Title = "Updated title";
            task.Completed = true;

            await context.SaveChangesAsync();
        }

        // Reopen the database and verify the changes.
        using (var context = new AppDbContext(options))
        {
            var updatedTask = await context.Tasks.FirstAsync();

            Assert.Equal("Updated title", updatedTask.Title);
            Assert.True(updatedTask.Completed);
        }
    }

    
    // Test 4: Check that deleting a task works.
    [Fact]
    public async Task Task_ShouldDeleteFromDatabase()
    {
        // Create a temporary database.
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        // Create and save a task.
        using (var context = new AppDbContext(options))
        {
            context.Tasks.Add(new TaskItem
            {
                Title = "Task to delete",
                Completed = false
            });

            await context.SaveChangesAsync();
        }

        // Find and delete the task.
        using (var context = new AppDbContext(options))
        {
            var task = await context.Tasks.FirstAsync();

            context.Tasks.Remove(task);
            await context.SaveChangesAsync();
        }

        // Verify that the task no longer exists.
        using (var context = new AppDbContext(options))
        {
            var remainingTasks = await context.Tasks.CountAsync();

            Assert.Equal(0, remainingTasks);
        }
    }

}
