import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

import List "mo:core/List";
import Time "mo:core/Time";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type BlogPost = {
    id : Nat;
    title : Text;
    content : Text;
    excerpt : Text;
    category : Text;
    author : Text;
    publishedDate : Int;
    published : Bool;
    featured : Bool;
  };

  module BlogPost {
    public func compareByDate(post1 : BlogPost, post2 : BlogPost) : { #less; #greater; #equal } {
      Int.compare(post1.publishedDate, post2.publishedDate);
    };
  };

  let blogPosts = Map.empty<Nat, BlogPost>();
  var nextId = 1;

  func getBlogPostInternal(id : Nat) : BlogPost {
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found") };
      case (?post) { post };
    };
  };

  public shared ({ caller }) func createPost(post : BlogPost) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create blog posts");
    };
    let newPost : BlogPost = {
      post with
      id = nextId;
      publishedDate = Time.now();
    };
    blogPosts.add(nextId, newPost);
    let currentId = nextId;
    nextId += 1;
    currentId;
  };

  public query ({ caller }) func getPost(id : Nat) : async BlogPost {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view unpublished posts");
    };
    getBlogPostInternal(id);
  };

  public query ({ caller }) func getPublicPost(id : Nat) : async BlogPost {
    let post = getBlogPostInternal(id);
    if (not post.published) { Runtime.trap("Post not published") };
    post;
  };

  public query ({ caller }) func getAllPosts() : async [BlogPost] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all posts");
    };
    blogPosts.values().toArray();
  };

  public query ({ caller }) func getPublishedPosts() : async [BlogPost] {
    blogPosts.values().toArray().filter(func(post) { post.published });
  };

  public query ({ caller }) func getFeaturedPosts() : async [BlogPost] {
    blogPosts.values().toArray().filter(func(post) { post.featured and post.published });
  };

  public query ({ caller }) func getPostsByCategory(category : Text) : async [BlogPost] {
    blogPosts.values().toArray().filter(func(post) { Text.equal(post.category, category) and post.published });
  };

  public shared ({ caller }) func updatePost(id : Nat, updatedPost : BlogPost) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update blog posts");
    };
    let existingPost = getBlogPostInternal(id);
    let post = {
      existingPost with
      title = updatedPost.title;
      content = updatedPost.content;
      excerpt = updatedPost.excerpt;
      category = updatedPost.category;
      author = updatedPost.author;
      published = updatedPost.published;
      featured = updatedPost.featured;
      publishedDate = existingPost.publishedDate;
    };
    blogPosts.add(id, post);
  };

  public shared ({ caller }) func deletePost(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete blog posts");
    };
    ignore getBlogPostInternal(id);
    blogPosts.remove(id);
  };

  public query ({ caller }) func searchPostsByTitle(searchTerm : Text) : async [BlogPost] {
    blogPosts.values().toArray().filter(func(post) { post.title.contains(#text searchTerm) and post.published });
  };

  let samplePosts : [BlogPost] = [
    {
      id = 1;
      title = "Understanding Contract Law";
      content = "This article provides an overview of contract law principles.";
      excerpt = "An overview of contract law principles.";
      category = "Contract Law";
      author = "Kishore Thapa";
      publishedDate = 0;
      published = true;
      featured = true;
    },
    {
      id = 2;
      title = "Criminal Law Basics";
      content = "A look into the basics of criminal law and its procedures.";
      excerpt = "Basics of criminal law.";
      category = "Criminal Law";
      author = "Kishore Thapa";
      publishedDate = 0;
      published = true;
      featured = false;
    },
    {
      id = 3;
      title = "Property Law Insights";
      content = "Discussing important aspects of property law.";
      excerpt = "Important aspects of property law.";
      category = "Property Law";
      author = "Kishore Thapa";
      publishedDate = 0;
      published = true;
      featured = true;
    },
  ];

  public shared ({ caller }) func seedSamplePosts() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can seed sample posts");
    };
    let samplePostsIter = samplePosts.values().enumerate();
    samplePostsIter.forEach(
      func((index, post)) {
        let newPost : BlogPost = {
          post with
          id = nextId;
          publishedDate = Time.now();
        };
        blogPosts.add(nextId, newPost);
        nextId += 1;
      }
    );
  };
};
