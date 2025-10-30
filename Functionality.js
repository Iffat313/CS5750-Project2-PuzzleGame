let Number_Of_Moves = 0; //int type variable of how many moves the user used in their current game

let StartTime;
let StopWatchInterval;
let ElapsedPausedTime = 0;

function SwapTiles(CellA, CellB){ //so we can allow user to swap a Tile that is adjancet to a blank Tile (slot)
    /* Basically swapping two variables by getting the id and then getting the class attribute then modifying the class attribute which contains the location of the cell on the puzzle piece */
    let PlaceHolder = document.getElementById(CellA).className; /* document.getelementbyid is a dom method which allows us to maniuplate/take action to a specific html element by getting its id*/
    document.getElementById(CellA).className = document.getElementById(CellB).className; //intialized A with B
    document.getElementById(CellB).className = PlaceHolder; //intialized cellB with the original value of cellA
    //this function alone won't be sufficent to move the cell. As we will use it in another function

}

function Shuffle(){
    //this function will take SwapTiles() and do a mathmatical operation on it
    //All in all, this function will switch the cells around the image creating the actual puzzle
    //nested loop to access each cell of the 4x4 puzzle board
    for(let Row=1; Row<=4; Row++){ //outer for loop accesses the desired row of the 4x4 puzzle board

        for(let Column=1; Column<=4; Column++){ //inner for loop accesses the desired column of the 4x4 puzzle board
            //pick a random row from 1 - 4
            
            let SecondRow=Math.floor(Math.random()*4+1); //value will be of int type

            //pick a ranodm column from 1 - 4

            let SecondColumn=Math.floor(Math.random()*4+1); //value will be of int type

            //now call the function SwapTiles() but we pass the values as a string per append as the id of each cell is a string
            SwapTiles("Cell"+Row+Column, "Cell"+SecondRow+SecondColumn);

        }

    }

}
//User should only be able to click on the tiles that are adjacent to the blank tiles 
function ClickTile(Row,Column){
    //get the user selected cell via it's id attribute and class attribute
    let Cell = document.getElementById("Cell"+Row+Column);
    let Tile = Cell.className;

    if(Tile!="Tile16"){
        //is the white tile on the right
        if(Column<4){ //check if the current Cell were on is the Tile9
            if(document.getElementById("Cell"+Row+(Column+1)).className=="Tile16"){
                Number_Of_Moves++;
                Moves();
                SwapTiles("Cell"+Row+Column, "Cell"+Row+(Column+1));
                return;
            }
        }
    }

    //check if the white tile is on the left (so now you will go backwards/decrement)
    if(Column>1){
        if(document.getElementById("Cell"+Row+(Column-1)).className=="Tile16"){
            Number_Of_Moves++;
            Moves();
            SwapTiles("Cell"+Row+Column, "Cell"+Row+(Column-1));
            return;
        }
    }
    
    //check if the white tile is above (so now you will decrement - because you're going up row, the up the lesser the row)
    if(Row>1){
        if(document.getElementById("Cell"+(Row-1)+Column).className=="Tile16"){
            Number_Of_Moves++;
            Moves();
            SwapTiles("Cell"+Row+Column, "Cell"+(Row-1)+Column);
            return;
        }
    }

    //check if the white tile is below (so now you will increment - because youre going down row, the down the greater the row)
    if(Row<4){
        if(document.getElementById("Cell"+(Row+1)+Column).className=="Tile16"){
            Number_Of_Moves++;
            Moves();
            SwapTiles("Cell"+Row+Column, "Cell"+(Row+1)+Column);
            return;
        }
    }
}

function GameOver(){} //math.random() - Game ends when user completes puzzle


//THE FUNCTIONS BELOW WILL BE USED TO TRACK HOW MUCH TIME THE USER USES PER GAME
function StopWatch(){ //how much time has the user spent on the game?
    let CurrentTime = new Date().getTime(); //get current time in milliseconds
    let ElapsedTime = CurrentTime - StartTime;
    let Seconds = Math.floor(ElapsedTime / 1000) % 60;
    let Minutes = Math.floor(ElapsedTime / 1000 / 60) % 60;
    let Hours = Math.floor(ElapsedTime / 1000 / 60 / 60); 
    let TimeValue = Zero(Hours) + ":" + Zero(Minutes) + ":" + Zero(Seconds);
    document.getElementById("Time").innerHTML = "Time Used: " + TimeValue;
} 

function StartStopWatch(){
    if(!StopWatchInterval){
        StartTime = new Date().getTime() - ElapsedPausedTime;
        StopWatchInterval = setInterval(StopWatch, 1000);
    }
}

function STOPStopWatch(){
    clearInterval(StopWatchInterval);
    ElapsedPausedTime = new Date().getTime() - StartTime;
    StopWatchInterval = null;
}

function ResetStopWatch(){
    STOPStopWatch();
    ElapsedPausedTime = 0;
    document.getElementById("Time").innerHTML = "00:00:00";
}

// done^


function Moves(){ //count the number of moves (tiles moved as this is the only action)
    document.getElementById("NOM").innerHTML = "Number of Moves: " + Number_Of_Moves;
} 


function Zero(Number){
    if(Number<10){
        return "0"+Number;
    }
    return ""+Number;
}

function Button(Choice){
    if(Choice == "New Game"){ //Start a new game via "New Game button" - this is also another way the game ends
        Number_Of_Moves=0; //if user starts a new game we should reset the number of moves
        Moves(); //call the function so results are explicitly shown
        Shuffle();
        ResetStopWatch();
        StartStopWatch();
    }
    else if(Choice == "Simple Game"){ //start a new game via "Simple Game button"  where there is only one tile out of position - also another way the game ends
        //we can use the logic in Shuffle() to achieve this but simply omit the for loop
        //we can also re-declare those variables as they're local to that scope
        Reset(); //the reset for simple game is different so we must call another function to re-orientate the puzzle piece.
        let Row=Math.floor(Math.random()*4+1); 
        let Column=Math.floor(Math.random()*4+1); 
        let SecondRow=4;
        let SecondColumn=4;
        SwapTiles("Cell"+Row+Column, "Cell"+SecondRow+SecondColumn);
    }
}

function Reset(){
    Number_Of_Moves=0;
    Moves();
    ResetStopWatch();
    StartStopWatch();
    let x = 1
    for( let Row = 1; Row<=4; Row++){
        for(let Column = 1; Column<=4; Column++){
            document.getElementById("Cell"+Row+Column).className="Tile"+x;
            x++;
        }
  }

}

function Win(){ //the user has win, when the puzzle pieces or cells are in their sequential respective order via the correct value of the class attribute
    let Correct_Tile_Position_Count = 0;
    let x = 1;
    for( let Row = 1; Row<=4; Row++){
        for(let Column = 1; Column<=4; Column++){
            if(document.getElementById("Cell"+Row+Column).className=="Tile"+x){
                Correct_Tile_Position_Count++;
            }
            x++;
            
        }
    }

    if(Correct_Tile_Position_Count==16){
        alert("Congrats! You completed the puzzle \n You used this number of moves: " + Number_Of_Moves + "\n You used this amount of time: " + TimeUsed);
        window.location.reload();
    }

}