import React, {useState} from 'react';
import Bill from "./conponents/Bill";
import Tip from "./conponents/Tip";


const App = () => {
  const [bill,  setBill] = useState(0);
  const [tip, setTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);


  console.log(tip, friendTip);
  function handleReset() {
    setBill(0);
    setTip(0);
    setFriendTip(0);
  }



  return (
    <div className='wrapper'>
      <div className='main-container'>
        <Bill setBill={setBill} bill={bill} />
        <Tip question="How did you like the service?" setTip={setTip} tip={tip}/>
        <Tip question="How did your friend like the service? " setTip={setFriendTip} tip={friendTip}/>
        <div>
          {bill > 0 && <p className='total'>You pay ${bill + (tip + friendTip) / 100 * bill} (${bill} +  ${tip + friendTip / 100 * bill} tip)</p>}
        </div>
        <button onClick={handleReset}>Reset</button>
      </div>

    </div>
  )
}

export default App
