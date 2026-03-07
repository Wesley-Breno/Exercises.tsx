import { Heading } from './components/Heading'

import './styles/theme.css'
import './styles/global.css'
import { TimerIcon } from 'lucide-react';


function App() {
  return (
    <>
      <Heading>
        Hello world
        <button>
          <TimerIcon />
        </button>
      </Heading>
      <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, molestias. Reiciendis, rerum vero voluptates veniam, praesentium nemo autem tenetur et saepe delectus impedit alias placeat neque ex ratione, assumenda sint?</p>
    </>
  )
}

export default App;
