import { useState } from 'react'
import SumCalculation from './SumCalculation'
import ListFiltration from './ListFiltration'
import FullName from './FullName'
import Form from './Forms'
import BuyNotification from './BuyNotification'
import ProfileCleaning from './ProfileCleaning'
import ChainReaction from './ChainReaction'

function App() {
  //Не до кінця розумію що треба робити в завданні 3.1, тому зробив лише те, що зрозумів, пріцє точно не так як треба
  return (
    <> 
    <SumCalculation />
    <hr /><hr />
    <ListFiltration />
    <hr/><hr/>
    <FullName />
    <hr/><hr/>
    <Form />
    <hr/><hr/>
    <BuyNotification />
    <hr/><hr/>
    <ProfileCleaning />
    <hr/><hr/>
    <ChainReaction />
    </>
  )
}

export default App
