const SpeechRecognition = window.SpeechRecognition|| window.webkitSpeechRecognition;
if(!SpeechRecognition){
     alert("Sorry, your browser doesn't support Speech Recognition. Try Google Chrome.");
}else{
     let recognition = new SpeechRecognition();
     let isListening = false;
     let rem=document.getElementById('rem');
     let textarea = document.getElementById("text"); 
     recognition.lang='en-US';        
     recognition.continuous = true;      
     recognition.interimResults = false;
     recognition.onresult = function(event) {
          for (let i = event.resultIndex; i < event.results.length; i++) {
               textarea.value += event.results[i][0].transcript; 
          }
     };
     function listen(){
          if(!isListening){
               isListening=true;
               recognition.start();
               rem.classList.replace('fa-microphone-slash','fa-microphone-lines')
          }
          else{
               isListening=false;
               recognition.stop()
               rem.classList.replace('fa-microphone-lines','fa-microphone-slash')
          }
     }    
}