use laravel::model::{BelongsToMany, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::Post;

#[model(route_key = "slug")]
pub struct Tag {
    pub id: i64,
    pub slug: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to_many]
    pub posts: BelongsToMany<Post>,
}

#[factory(Tag)]
pub struct TagFactory;

impl TagFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Tag> {
        create!(Tag {
            slug: fake.unique().word(),
        })
    }
}
