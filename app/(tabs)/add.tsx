import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function add() {

    // ประกาศตัวแปร 


    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [name, setName] = useState("")
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [price, setPrice] = useState("")
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [allSnack, setAllSnack] = useState("")

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        loadSnack()
    }, [allSnack])

    // 3
    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if(data != null){   
            setAllSnack(JSON.parse(data))
        }
    }
    // 1
    async function addSnack() {
        // เตรียมข้อมูล
        const snack = {
            snackName: name,
            snackPrice: price
        }

        // test
        console.log(snack)

        // 2
        const newSnack = [...allSnack, snack]
        // อธิบายก่อน
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }


    return (
        <View style={MyStyle.all}>
            <Text style={MyStyle.o}>เพื่มข้อมูล {name} | {price}</Text>
            {/* ช่องรับชื่อ  */}
            <TextInput style={MyStyle.i} value={name} onChangeText={setName} placeholder='กรอกชื่อขนม'/>
            {/* price */}
            <TextInput style={MyStyle.i} value={price} onChangeText={setPrice} placeholder='กรอกราคาขนม' />

            <TouchableOpacity onPress={addSnack}>
                <Text style={MyStyle.button}>บันทึก</Text>
            </TouchableOpacity>

        </View>
    )
}

const MyStyle = StyleSheet.create({
    i: {
        width: "80%",
        borderWidth: 1,
        borderRadius:5,
        marginBottom:10,
        marginTop:20
    },

    all: {
        alignItems:"center",
        marginTop:"50%"
    },

    button:{
        backgroundColor:"black",
        marginTop:10,
        padding:10,
        borderRadius:5,
        color:"white"
    },

    o: {

        backgroundColor:"#DAA520",
        padding: 10,
        borderRadius: 10,
        width: 250
    }
})