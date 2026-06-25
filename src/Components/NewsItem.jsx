import React from 'react'

export default function NewsItem(props) {
    return (
        <>
            <div className="card">
                <img src={props.pic??"/images/nopic.jpg"} height={200} className="card-img-top" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title">{props.title}</h5>
                        <div className='source'>
                            <p>{props.source?.slice}</p>
                            <p>{new Date(props.date).toLocaleDateString()}</p>
                        </div>
                        <p className="card-text">{props.description}</p>
                        <a href={props.url} target='-blank' className="btn btn-secondary w-100">Read Full Artical</a>
                    </div>
            </div>
        </>
    )
}
