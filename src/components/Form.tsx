import { z } from "zod"
import {data} from '../utils/data'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";


// interface FormValues {
//   firstName: string;
//   lastName?: string;
//   email: string;
//   phone: string;
//   terms: boolean;
// }

interface dataProps {
     type : string,
     label: string,
     id: string
}

const Form = () => {

  const validationShape: Record<string, z.ZodTypeAny> = {};
 
  data.map((field: dataProps) => {
    switch(field.id){
        case "firstName":
              validationShape[field.id] = z.string().min(3, "Name must be required");
        break;      
        case "lastName": 
              validationShape[field.id] = z.string().optional()
        break;
        case "email":
              validationShape[field.id] = z.string().email("Must be in valid formt") 
        break;
        case "phone":
              validationShape[field.id] = z.string().min(10, "Wrong Number").max(10, "Wrong Number")
        break;
        case "terms":
              validationShape[field.id] = z.boolean().refine((data) => data === true, 
              "Accept terms and conditions");                
    }
  })

  const formSchema = z.object(validationShape);
  type FormValues = z.infer<typeof formSchema>;
  const {handleSubmit, register, formState: {errors}, reset} = useForm({
      resolver: zodResolver(formSchema)
  })

  const submitForm = (data: FormValues) => {

    console.log("submitted data : ", data);
  }

  const handleCancel = () =>{

      reset()
}

  return (
    <div>
        Dynamic Form : 
        <hr />
        <form onSubmit={handleSubmit(submitForm)}>
        {
            data.map((field : dataProps) => (
                // {console.log("Value : ", field)}
                <div key={field.id}>
                  {/* {console.log(field.id)} */}
                <label htmlFor={field.id}>{field.label}</label>
                <input type={field.type} {...register(field.id)} />
                <span>{errors[field.id] && errors[field.id]?.message}</span>
                </div>
            ))
        }
        <br />
        <button onClick={handleCancel}>Cancel</button> &nbsp; &nbsp; <button>Submit</button> 
        </form>
    </div>
  )
}

export default Form