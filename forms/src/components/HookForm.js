// import React from 'react'
import { useForm } from 'react-hook-form'

export default function HookForm() {
    const { register, handleSubmit, formState:{errors} } = useForm();

    const storeData = (data) =>{
        console.log(data);
    }

  return (
    <div>
        <form onSubmit={handleSubmit(storeData)}>
            Name:<input {...register('FirstName',{required:'Name is Required'})} /> <br/>
            Email:<input {...register('Email',{required:'Email is Required'})} /> <br/>
            {errors.FirstName?<><p>{errors.FirstName.message}</p></>:null}
            {errors.Email?<><p>{errors.Email.message}</p></>:null}
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}
