import React from 'react';

const Section = ({post, openPost}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <a href=""
                    onClick={event => {
                        event.preventDefault();
                        openPost(post.id);
                    }}
                >View all</a>
            </div>
        </section>
    );
};

export default Section;