use laravel::head::schema::{BlogPosting, Person};
use laravel::head::{Head, OgImage, OgType};
use laravel::model::{BelongsToMany, Faker, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, ToSpan};

use crate::models::Tag;

/// A blog post rendered from `content/blog/<slug>.md`. `posts:import` writes every column on deploy; a post with
/// no `published_at` is a draft and never leaves the database.
#[model(route_key = "slug")]
pub struct Post {
    pub id: i64,
    pub slug: String,
    pub title: String,
    pub description: String,
    pub hero_image: Option<String>,
    /// The hero's pixel size, rendered on its `<img>` so the page reserves its space before it loads.
    pub hero_width: Option<i32>,
    pub hero_height: Option<i32>,
    pub reading_minutes: i32,
    #[serde(skip)]
    pub markdown: String,
    // Pages that show the body pass it as its own prop, so lists of posts don't carry every article.
    #[serde(skip)]
    pub html: String,
    pub published_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to_many]
    pub tags: BelongsToMany<Tag>,
}

impl From<&Post> for Head {
    fn from(post: &Post) -> Self {
        let mut article = BlogPosting::new()
            .headline(&post.title)
            .description(&post.description)
            .author(Person::new().name("Joey McKenzie"));
        let mut head = Head::new()
            .title(&post.title)
            .description(&post.description)
            .og_type(OgType::Article);

        if let Some(published_at) = post.published_at {
            article = article.date_published(published_at);
            head = head.meta("article:published_time", published_at.to_string());
        }
        if let Some(image) = &post.hero_image {
            article = article.image(image);
            head = head.og_image(OgImage::new(image).alt(&post.title));
        }

        head.schema(article)
    }
}

impl Post {
    pub fn published() -> laravel::db::Builder<Self> {
        Post::query()
            .filter(Post::published_at.is_past())
            .order_by(Post::published_at.desc())
    }
}

#[factory(Post)]
pub struct PostFactory;

impl PostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Post> {
        let body = fake.paragraphs(3);

        create!(Post {
            slug: fake.unique().slug(),
            title: fake.sentence(),
            description: fake.sentence(),
            reading_minutes: 1,
            html: format!("<p>{body}</p>"),
            markdown: body,
            published_at: fake.past(365.days()),
        })
    }

    #[must_use]
    pub fn draft(self) -> Self {
        self.state(|post, _| post.published_at(None::<Timestamp>))
    }
}
