import { useState, useEffect } from "react";
import CommentForm from "./commentform";
import ListComments from "./listcomments";


let Post = () => {

        let [Likes, setLike] = useState(0);
        let updateLikes = () => setLike(Likes+1);


        let [btnComment, setBtnComment] = useState(false);
        let isShowComment = () => setBtnComment(!btnComment);
        
        
        let [textComment, setTextComment] = useState("")
        let getCommentData = (comment) => {
            setTextComment(comment)
        }
        let listCom = [
            {id:1, text:"Me gustan mucho las motos"},
            {id:2, text:"Deberían sacar una 500"}
        ];
        let NextID = 3;
        let [listData, setListData] = useState(listCom);

        useEffect(()=>{
            if(textComment){
                setListData([
                    ...listData, 
                    {id: NextID++, text: textComment}
                ]);
            }
        }, [textComment]);

    return(
        <div className="card" style={{width:"24rem"}} >
                <div className="card-body">
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap:'70px'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                            <img src="Foto Perfil.png" className="card-img-top" alt="mt-07" height={40} style={{borderRadius: '50%'}} />
                            <div style={{display: 'flex', flexDirection: 'column'}}>
                                <h4 className="nombre-perfil" style={{margin: 0.5, fontSize: "1rem", width:"10rem"}} >Denis Valencia Zapata</h4>
                                <p className="publicado" style={{margin: 0, fontSize: '0.8rem'}}>20 s 🌎</p>
                            </div>
                        </div>

                        <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                            <button aria-label="Opciones" title="Opciones" className="btn" style={{border: 'none', background: 'transparent', fontSize: '1.2rem'}}>⋯</button>
                            <button aria-label="Cerrar" title="Cerrar" className="btn" style={{border: 'none', background: 'transparent', fontSize: '1.2rem'}}>×</button>
                        </div>
                    </div>
                    <p className="card-text">El sueñito</p>
                    <hr/>
                        <img src="https://yamaha-mundoyamaha.com/wp-content/uploads/2025/05/MT-07_gris.webp" className="card-img-top" alt="mt-07" height="230px"/>
                    </div>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item d-flex justify-content-around">

                            <span>👍🏻❤️‍🔥 {Likes}</span> <span>🗯️{listData.length}</span>
                        </li>
                        <li className="list-group-item d-flex justify-content-around">
                            
                            <button className="btn btn-secundary"
                                onClick={updateLikes}
                            >👍🏻Likes</button> <button className="btn btn-secundary"
                                onClick={isShowComment}
                            >🗯️Comments</button>
                        </li>
                    </ul>
                    <div className="card-footer" style={{backgroundColor:"white"}}>
                        {btnComment && <CommentForm getCommentData = {getCommentData}/>}
                    </div>
                    <ListComments listComData = {listData}/>
        </div>
    )
}

export default Post;
