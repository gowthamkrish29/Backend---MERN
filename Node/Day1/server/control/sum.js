const sum = (a,b)=>{

   return a+b

}

export default sum

export const multiply = (c,d)=>{

    return c * d

}

export const subtract = (a,b)=>{
    
    return a - b

}

export const looping = (...num)=>{

    let add = 0

    for (let i=0;i<num.length;i++){
        add += num[i]
    }

    return add
}

export const greet = (name)=>{

    return `Hello ${name}! WELCOME TO NODE.js`

}