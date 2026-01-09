const model=require('./model');

const createUser=async(data)=>{
    const user=new model(data);
    return await user.save();
}

const getUser=async()=>{
    return await model.find();
}           

const updateUser=async(data)=>{
    const {name,email}=data;
    return await model.findOneAndUpdate({email:email},{name:name},{new:true});
}   

const deleteUser=async(id)=>{
    return await
    model.findByIdAndDelete(id);
}       


module.exports={createUser,getUser,updateUser,deleteUser};