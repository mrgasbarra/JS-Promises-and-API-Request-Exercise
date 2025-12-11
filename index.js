//Part 1: Joke APIS

//Part 1.1: Random Joke

//psuedocode
//DECLARE async function for random joke.
//TRY to fetch a result from the API
//DECLARE element equal the result.
//LOG Setup and punchline.
//CATCH any error

async function randomJoke(){ //async function for pulling one random.'
    try{
        const results = await axios.get("https://official-joke-api.appspot.com/random_joke"); //fetches the api
        let joke = results.data; //declares element for results
        console.log("Setup: " + joke.setup); //log the setup to the joke
        console.log("Punchline: " + joke.punchline); //log the punchline to the joke
    } catch(err) { //catch any error
        console.error("Failed to load random joke!", err);
    }
}

//Part 1.2: Multiple Joke

async function multipleJokes() { //async function for pulling 10 random jokes
    try {
        const results = await axios.get("https://official-joke-api.appspot.com/random_ten");
        console.log("10 JOKES:");
        let jokes = results.data
        for(let counter = 0; counter < jokes.length; counter++){
            let jokesResults = results.data[counter];
            console.log("Joke No." + (counter + 1));
            console.log("Setup: " + jokesResults.setup);
            console.log("Punchline: " + jokesResults.punchline);
        }
    }catch(err) { //catch any error
        console.error("Failed to load 10 random jokes!", err);
    }
}

//Part 1.3: Jokes by Type

async function progJokes() {
    try {
        const results = await axios.get("https://official-joke-api.appspot.com/jokes/programming/ten"); //call to API
        console.log("10 PROGRAMMING JOKES"); // LOG Title 
        let program = results.data; //declare element for the result
        for(let counter = 0; counter < program.length; counter++){ //while less than 10 jokes, loop. 
            let programResults = results.data[counter]; //declare program for the results from the array index based on where the counter currently is
            console.log("Programming Joke No." + (counter + 1)); //log the joke number
            console.log("Setup: " + programResults.setup); // log the setup
            console.log("Punchline: " + programResults.punchline); //log the punchline
        }
    }catch(err) { //catch any error
        console.error("Failed to load 10 random jokes!", err);
    }
}

//Part 1.4: Multiple Requests for the Same Thing

async function multipleRequests() {
    try {
        const requests = [
            await axios.get("https://official-joke-api.appspot.com/random_joke"),
            await axios.get("https://official-joke-api.appspot.com/random_joke"),
            await axios.get("https://official-joke-api.appspot.com/random_joke"),
            await axios.get("https://official-joke-api.appspot.com/random_joke"),
        ];

        const results = await Promise.all(requests);
        console.log("FOUR RANDOM JOKES!")
        for(counter = 0; counter < results.length; counter++){
            let randomJokes = results[counter].data;
            console.log("Random Joke No." + (counter + 1)); //log the joke number
            console.log("Setup: " + randomJokes.setup); // log the setup
            console.log("Punchline: " + randomJokes.punchline); //log the punchline
        }        
    }catch(err) { //catch any error
        console.error("Failed to load 4 random jokes!", err);
    }
}


async function fiveLoggedJokes(){
    try {
        console.log("FIVE JOKES:");
        for(counter = 0; counter < 5; counter++){
            const results = await axios.get("https://official-joke-api.appspot.com/random_joke");
            let fiveJokes = results.data
            console.log("Random Joke No." + (counter + 1)); //log the joke number
            console.log("Setup: " + fiveJokes.setup); // log the setup
            console.log("Punchline: " + fiveJokes.punchline); //log the punchline
        }
    }catch(err) { //catch any error
        console.error("Failed to load 5 random jokes!", err);
    }
}

//Part 2: Deck of Cards API

async function cardAPI(){
    try {
        //Part 2.1: New Deck
        const deckResults = await axios.get("https://deckofcardsapi.com/api/deck/new/");
        let deck = deckResults.data.deck_id;
        console.log("You're drawing from Deck ID: " + deck);

        //Part 2.2: Draw One Card=
        let res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck}/draw/?count=1`);
        console.log("You drew the " + res.data.cards[0].value + " of " + res.data.cards[0].suit);
       
        //Part 2.3 Draw Multiple Cards
        res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck}/draw/?count=5`);
        console.log("You drew the 5 following cards:");
            for(let card = 0; card < res.data.cards.length; card++){
                let cardNum = res.data.cards[card];
                console.log("Card No." + (card + 1) + ": " + cardNum.value + " of " + cardNum.suit);
            }

        //Part 2.4: Shuffle and Re-Draw

        await axios.get(`https://deckofcardsapi.com/api/deck/${deck}/shuffle/`);
        res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck}/draw/?count=2`);
        console.log("You shuffled the deck and drew the following 2 cards:");
            for(let card = 0; card < res.data.cards.length; card++){
                let cardNum = res.data.cards[card];
                console.log("card No." + (card + 1) + ": " + cardNum.value + " of " + cardNum.suit);
            }

        //Part 2.5: 4 Players Drawing 5 Cards

            async function drawCards(deck, count){
                const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck}/draw/?count=${count}`);
                return res.data.cards;
            }

            console.log("The Hands for all 4 Players");
                for(let player = 1; player <= 4; player++){
                    const hand = await drawCards(deck, 5);
                    console.log(`Player ${player}:`, hand.map(c => `${c.value} of ${c.suit}`).join(", "));
                }

    }catch(err) {
        console.error("Failed to load a deck. Try again!");
    }
}