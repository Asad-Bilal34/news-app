import React, { Component } from "react";
import NewsItem from "./component/NewsItem";
import PropTypes from "prop-types";
import Spinner from "./component/Spinner";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: "pk",
    pageSize: 3,
    category: "general",
    apiKey: "0488c2a9212a4bcbb0acd6a59812b024", 
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
    apiKey: PropTypes.string,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 1,
      loading: true,
      totalResults: 0,
    };
    document.title = `${this.capitalizeFirst(this.props.category)} - NewsApp`;
  }

 
  capitalizeFirst = (string) =>
    string.charAt(0).toUpperCase() + string.slice(1);

  
  async fetchNews(page) {
    this.props.setProgress(10);
    this.setState({ loading: true });

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${this.props.pageSize}`;
    this.props.setProgress(30);
    let data = await fetch(url);
    let pasdata = await data.json();
    this.props.setProgress(50);

    this.setState((prevState) => ({
      articles:
        page === 1
          ? pasdata.articles || [] 
          : prevState.articles.concat(pasdata.articles || []), 
      totalResults: pasdata.totalResults || 0,
      page: page,
      loading: false,
    }));
    this.props.setProgress(100);

  }

  
  async componentDidMount() {
    this.fetchNews(1);
  }

  fetchMoreData = () => {
    this.fetchNews(this.state.page + 1);
  };

  render() {
    return (
      <div className="container">
        <h2 className="text-center mb-3">
          NewsApp - Top {this.capitalizeFirst(this.props.category)} Headlines in{" "}
          {this.props.country.toUpperCase()}
        </h2>

        {this.state.loading && this.state.articles.length === 0 ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner />
          </div>
        ) : (
          <InfiniteScroll
            dataLength={this.state.articles.length}
            next={this.fetchMoreData}
            hasMore={this.state.articles.length < this.state.totalResults}
            loader={
              <div className="d-flex justify-content-center my-3">
                <Spinner />
              </div>
            }
            endMessage={
              <p style={{ textAlign: "center", marginTop: "20px" }}>
                <b>No more articles available</b>
              </p>
            }
            style={{ overflow: "visible" }}
          >
            <div className="row">
              {this.state.articles
                .filter((element) => element && element.title)
                .map((element, index) => (
                  <div className="col-md-4" key={element.url || index}>
                    <NewsItem
                      title={element.title || "No Title"}
                      description={element.description || "No description"}
                      imageUrl={element.urlToImage}
                      newsUrl={element.url}
                      author={element.author || "Unknown"}
                      date={element.publishedAt}
                      source={element.source?.name || "Unknown"}
                    />
                  </div>
                ))}
            </div>
          </InfiniteScroll>
        )}
      </div>
    );
  }
}

export default News;
