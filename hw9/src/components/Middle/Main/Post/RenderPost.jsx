import React, {useRef, useState} from 'react';
import voteup from '../../../../assets/img/voteup.png';
import votedown from '../../../../assets/img/votedown.png';
import date from '../../../../assets/img/date_16x16.png';
import commentsIcon from '../../../../assets/img/comments_16x16.png';

const RenderPost = ({
    post,
    user,
    makeComment,
    openPost,
    showCommentSection = false,
}) => {
    const textInputRef = useRef(null);
    const [error, setError] = useState('');

    const comments = post.comments ?? [];

    const handleSubmit = (event) => {
        event.preventDefault();
        const text = textInputRef.current.value.trim();
        if (!text) {
            setError('Text can not be empty');
            return;
        }
        if (!user) {
            setError('sign to write comment');
            return;
        }
        makeComment(post.id, text);
        textInputRef.current.value = '';
        setError('');
    };

    const renderComment = (comment) => {
        const listOfLines = comment.split('\n');
        return listOfLines.map((line, index) => <p key={index}>{line}</p>);
    };

    const commentForm = user && (<div className="form">
        <div className="header">Write Comment</div>
        <div className="body">
            <form method="post" action="" onSubmit={handleSubmit}>
                <input type="hidden" name="action" />
                <div className="field">
                    <div className="name">
                        <label htmlFor="text">Text</label>
                    </div>
                    <div className="value">
                                        <textarea
                                            id="text"
                                            name="text"
                                            ref={textInputRef}
                                            onChange={() => setError(null)}
                                        />
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                </div>
                <div className="button-field">
                    <input type="submit" value="Write" />
                </div>
            </form>
        </div>
    </div>);

    return (
        <>
            <article>
                <div className="title">
                    <a href=""
                        onClick={event => {
                            event.preventDefault();
                            openPost(post.id);
                        }}
                    >{post.title}</a>
                </div>
                <div className="information">By someone</div>
                <div className="body">{post.text}</div>
                <ul className="attachment">
                    <li>Announcement of <a href="#">Codeforces Round #510 (Div. 1)</a></li>
                    <li>Announcement of <a href="#">Codeforces Round #510 (Div. 2)</a></li>
                </ul>
                <div className="footer">
                    <div className="left">
                        <img src={voteup} title="Vote Up" alt="Vote Up" />
                        <span className="positive-score">+173</span>
                        <img src={votedown} title="Vote Down" alt="Vote Down" />
                    </div>
                    <div className="right">
                        <img src={date} title="Publish Time" alt="Publish Time" />
                        Some date
                        <img src={commentsIcon} title="Comments" alt="Comments" />
                        <a href="#">{comments.length}</a>
                    </div>
                </div>
            </article>
            {showCommentSection && <>
                {commentForm}
                <section className="comments">
                    <h2>Comments: {comments.length}</h2>

                    {comments.length === 0 ?
                        <p>No comments</p>
                        :
                        comments.map(comment => (
                            <div className="comment" key={comment.id}>
                                <strong>{comment.author.login}</strong>
                                {renderComment(comment.text)}
                            </div>
                        ))
                    }
                </section>
            </>}
        </>
    );
};

export default RenderPost;
/*
<article>
        <div class="title"><a href="/post/${post.id?c}">${post.title}</a></div>
        <div class="information">By ${post.user.login}, ${post.creationTime}</div>
        <div class="body">${post.text}</div>
        <#if post.tags?has_content>
            <div class="post-tags" style="margin: 10px 0">
                Tags: <#list post.tags as tag>${tag.name}<#sep>, </#list>
            </div>
        </#if>
        <ul class="attachment">
            <li>Announcement of <a href="#">Codeforces Round #510 (Div. 1)</a></li>
            <li>Announcement of <a href="#">Codeforces Round #510 (Div. 2)</a></li>
        </ul>
        <div class="footer">
            <div class="left">
                <img src="<@spring.url '/img/voteup.png'/>" title="Vote Up" alt="Vote Up" />
                <span class="positive-score">+173</span>
                <img src="<@spring.url '/img/votedown.png'/>" title="Vote Down" alt="Vote Down" />
            </div>
            <div class="right">
                <img src="<@spring.url '/img/date_16x16.png'/>" title="Publish Time" alt="Publish Time" />
                ${post.creationTime}
                <img src="<@spring.url '/img/comments_16x16.png'/>" title="Comments" alt="Comments" />
                <a href="#">68</a>
            </div>
        </div>
    </article>
    <#if writeCommentForm>
        <div class="form">
            <div class="header">Write Comment</div>
            <div class="body">
                <form method="post" action="">
                    <input type="hidden" name="action" />
                    <div class="field">
                        <div class="name">
                            <label for="text">Text</label>
                        </div>
                        <div class="value">
                            <textarea id="text" name="text">${commentForm.text!}</textarea>
                        </div>
                        <@error "commentForm.text"/>
                    </div>
                    <div class="button-field">
                        <input type="submit" value="Write">
                    </div>
                </form>
            </div>
        </div>
    </#if>
    <#if showComments>
        <#list post.comments as comment>
            <div class="comment" style="border: 2px solid var(--border-color); margin-bottom: 20px; padding-left: 10px">
                <div class="comment-user-login">
                    <h3 style="color: cadetblue; font-weight: bold; margin-top: 4px">${comment.user.login}</h3>
                </div>
                <div class="comment-text"
                        style="padding-left: 10px; border-left: 6px solid var(--border-color); margin-bottom: 4px">
                    ${comment.text}
                </div>
                <div class="comment-date">
                    <img src="<@spring.url '/img/date_16x16.png'/>" title="Publish Time" alt="Publish Time" />
                    ${comment.creationTime}
                </div>
            </div>
        </#list>
    </#if>
 */
