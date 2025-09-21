import React, { useState } from 'react'


let commentform = ({getCommentData}) => {
    let [comment, setcomment] = useState("");
    let getComment = (e) => {
        setcomment(e.target.value);
    }

  return (
    <div>
        <section className='comentarios'>
            <textarea style={{width:'22rem', alignContent:'center', textAlign:'center'}}
                placeholder='comenta algo'  
                value={comment} 
                onChange={getComment}
                >
                
            </textarea>
            <br />
            <button style={{backgroundColor:'lightgray'}} className='btn btn-secundary'
                onClick={()=>getCommentData(comment)}
            >comentar</button>
        </section>
    </div>
  )
}

export default commentform;