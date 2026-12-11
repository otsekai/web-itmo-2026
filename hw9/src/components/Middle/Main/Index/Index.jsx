import React from 'react';
import RenderPost from '../Post/RenderPost';

const Index = ({
    posts,
    openPost
}) => {
    return posts.map(post => {
        return <RenderPost key={post.id} post={post} openPost={openPost} />;
    });
};

export default Index;
