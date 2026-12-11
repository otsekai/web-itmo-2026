import React from 'react';
import RenderPost from './RenderPost';

const Post = ({
    user,
    post,
    makeComment,
    openPost
}) => {
    if (!post) {
        return <p>No such post</p>;
    }
    return (
        <RenderPost
            user={user}
            post={post}
            makeComment={makeComment}
            openPost={openPost}
            showCommentSection={true}
        />
    );
};

export default Post;