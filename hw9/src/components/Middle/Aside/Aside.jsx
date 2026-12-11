import React from 'react';
import Section from "./Section/Section";
import cl from './Aside.module.css'

const Aside = ({posts, openPost}) => {
    return (
        <aside className={cl.sidePosts}>
            {posts.map((post) =>
                <Section post={post} key={post.id} openPost={openPost}/>
            )}
        </aside>
    );
};

export default Aside;