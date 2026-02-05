import {View,Text,FlatList,TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function Home(){

        const [allSnack, setAllSnack] = useState<Snack[]>([])

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        loadSnack()
    }, [allSnack])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if(data != null){   
            setAllSnack(JSON.parse(data))
        }
    }

    async function removeSnack(index : number){
        const newSnack = allSnack.filter((_,i) => i != index)
        setAllSnack(newSnack)
        await AsyncStorage.setItem("snack",JSON.stringify(newSnack))

    }

    return(
        <View>
            <Text style={{textAlign:"center", marginBottom:10, marginTop:10,fontWeight:700,backgroundColor:"black",color:"white",padding:10}}>รายชื่อขนมในร้าน</Text>

        <FlatList        
        data={allSnack}
        keyExtractor={(_,i) => i.toString()}
        renderItem={({item,index})=>(
            <View style={{padding:15, backgroundColor:"#DAA520",margin:5,borderRadius:5,width:350,marginLeft:20}}> 
        <Text style={{color:"white"}}>ชื่อ : {item.snackName.toString()}</Text>
         <Text style={{color:"white"}}>ราคา : {item.snackPrice.toString()}</Text>
         <TouchableOpacity onPress={()=>removeSnack(index)}>
            <Text style={{color:"white", backgroundColor:"#8B0000",width:50,textAlign:"center",padding:3,marginTop:10}}>ลบ</Text>
         </TouchableOpacity>
         <Text>--------------------------------------</Text>
             </View>
       
        )}
        />

        </View>
    )
}