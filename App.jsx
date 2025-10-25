import { View, Text, Button } from 'react-native';
import React, { useState } from 'react'

const App = () => {
  const [count,setCount]=useState(100)
  const handlePress =()=>{
    const newCount=count+1;
    setCount(newCount)
  }
   const handlePress1 =()=>{
    const newCount=count-1;
    setCount(newCount)
  }
  return (<>
   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
  <Text style={{ fontSize: 20 }}>App</Text>
   <Text style={{ fontSize: 20 }}>App</Text>
  
  <Button title='press here' onPress={()=>handlePress()} />
    <Text>{count}</Text>
     <Button title='press here' onPress={()=>handlePress1()} />
  
 

</View>
</>
  )
}

export default App