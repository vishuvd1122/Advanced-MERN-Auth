import express from "express"

export const signUpController = async(req,res)=>{
    res.send("Signup Route")
}


export const logInController = async(req,res)=>{
    res.send("Log in Route")
}


export const logOutController = async(req,res)=>{
    res.send("Log out Route")
}