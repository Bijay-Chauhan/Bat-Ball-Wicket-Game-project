//object for win, lost, tie, add winning time and reset....
        let scoreStr= localStorage.getItem('score');
        let score;
        resetscore(scoreStr);

        function resetscore(scoreStr){
            score= scoreStr? JSON.parse(scoreStr) : {
            win: 0,
            lost: 0,
            tie: 0,
        }
        score.displayscore= function() {
            return `Result - won: ${score.win}, lost: ${score.lost}, tied: ${score.tie}`;
            }
            showresult();
        }
        
        //function for generate random number for computer choice...
        function generateComputerChoice(){
            let random = Math.random()*3;
            if(random>0 && random<=1){
            return 'Bat🏏';
            }else if(random>1 && random<=2){
            return 'Ball⚾';
            }else{
            return 'Wicket';
            } 
        }
        //function for comparing the result.......
        function getresult(usermove,computermove){
            //first if else condition....
            if(usermove==="Bat🏏"){
                if(computermove==='Bat🏏'){
                  score.tie++;
                  return 'Match tied';
                }else if(computermove==='Ball⚾'){
                  score.win++;
                  return 'You won the match 🏆';  
                }else if(computermove==='Wicket'){
                  score.lost++;
                  return 'Computer won the match😞';
                }    
                //second if else condtion....
            } else if(usermove==='Ball⚾'){
                if(computermove==='Bat🏏'){
                    score.win++;
                    return 'You won the match 🏆.';
                }else if(computermove==='Ball⚾'){
                    score.tie++;
                    return 'Match tied';
                }else if(computermove==='Wicket'){
                    score.lost++;
                    return 'computer won the match😞';
                }
                //third if else condition....
            } else{
                if(computermove==='Bat🏏'){
                    score.win++;
                    return 'You won the match 🏆.';
                }else if(computermove==='Ball⚾'){
                    score.lost++;
                    return 'computer won the match😞';
                }else if(computermove==='Wicket'){
                    score.tie++;
                    return 'match tied';
                }
            }
        }
        //function for checking the alert popop.....
        function showresult(usermove,computermove,result){
            localStorage.setItem('score', JSON.stringify(score));
            document.querySelector('#user').innerText=
            usermove ?`You have choosen ${usermove}.` :
            ' ';
            document.querySelector('#computer').innerText=
            computermove ?`computer choice is ${computermove}.`: 
            ' ';
            document.querySelector('#results').innerText = result || ' ';

            document.querySelector('#score').innerText =score.displayscore();
        }