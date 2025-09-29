import React, {Component} from 'react';
import {View} from 'react-native';

class App extends Component {
  render() {
    return (
      //flexDirection - 'row' ou 'columns' - fica entre linhas os blocos ou colunas
      //justifyContent - 'flex-start', 'center', 'flex-end' - alinhamento dos blocos
      <View style={{flex:1, flexDirection: "row", justifyContent: 'space-between', alignItems:'flex-end'}}>  
        <View style={{width:50 ,height:50, backgroundColor:'green'}}> </View> 

        <View style={{width: 50, height: 50, backgroundColor:'red'}}> </View>

        <View style={{width:50, height: 50, backgroundColor:'yellow'}}> </View>
      </View>
    );
  }
}

export default App;
