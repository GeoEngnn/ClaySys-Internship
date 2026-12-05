using API_design.apiDtos;
using API_design.postApi;
const string GetGameEndpointName = "GetGame";

var builder = WebApplication.CreateBuilder(args);
// Think of it as a preparation stage where you configure your application before starting it.

// Database services.



// Authentication services.



// API controllers.



// Dependency injection services.

var app = builder.Build();
// I have finished configuring my application. Now construct the actual web application using those configurations.


// The routing system examines the incoming request and identifies:
// - HTTP method: GET
// - Request path: /students
// It compares these against the registered endpoint patterns.



List<ApiDtos> games = [
    new(
        1,
        "Street Fighter 2",
        "Fighting",
        19.99M,
        new DateOnly(1992, 7, 15)),

        new(
        2,
        "The Witcher 3",
        "RPG",
        39.99M,
        new DateOnly(2015, 5, 19)
    ),

    new(
        3,
        "Minecraft",
        "Sandbox",
        29.99M,
        new DateOnly(2011, 11, 18)
    )
];

// Get/games:

app.MapGet("/games", () => games);



// MapGet() defines an HTTP GET endpoint.
// "When someone sends a GET request to this endpoint, execute this function and return Hello World!"

// Get/games/1:

// The {id} is a route parameter. It represents a dynamic value that the client can provide through the URL.



app.MapGet("/games/{id}", (int id) => games.Find(game => game.Id ==id)).WithName(GetGameEndpointName); 

        // Take an individual game object and check whether its Id matches the requested id.


// Post/games 

// ASP.NET Core automatically deserializes this JSON into a PostApi object.
// The name newGame is just a variable name(newGame as a parameter which is the deserailised object).

app.MapPost("/games", (PostApi newGame) =>
{   //The collection (games) with an individual object (game).

    //one new game object

    ApiDtos game =new(
        // body of the game object and its values
        games.Count +1,
        newGame.Name,      
        newGame.Genre,
        newGame.Price,
        newGame.RealseDate
    );
    games.Add(game);  

// This adds the newly created ApiDtos object to your existing list(along with id ).   


    return Results.CreatedAtRoute(GetGameEndpointName,new{id=game.Id},game);

// GetGameEndpointName--This is the name of your GET endpoint.So CreatedAtRoute() uses this name to identify the GET endpoint.

// new { id = game.Id } --- This creates an anonymous object containing the "get" route parameter.(Your GET endpoint expects:"/games/{id}")

// Passing game tells ASP.NET Core:

// "Include this newly created game object in the HTTP response body."

});




app.Run();
