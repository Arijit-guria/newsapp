import Spinner from './Spinner'
import React, { Component } from 'react'
import NewsItem from './NewsItem'


export class News extends Component {
  article= [
       
    ]
  constructor(){
    super();
    console.log('hello i am a constructor from news component');
    this.state={
      article:this.article,
      loading:false,
      page:1
    }
  }

  async componentDidMount(){
    this.props.setProgress(10);
  this.setState({loading:true})
  
  let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=9233a67d6ea4441ab1ccc546866b05b7&page=1&pageSize=10`;
  
  let data=await fetch(url);
  let parseData=await data.json()

  this.setState({
    article:parseData.articles,
    totalResults:parseData.totalResults,
    loading:false
  });
  this.props.setProgress(100);
}
  handlePreviousClick=async()=>{
    this.props.setProgress(10);
    
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=9233a67d6ea4441ab1ccc546866b05b7&page=${this.state.page-1}&pageSize=10`;
    let data=await fetch(url);
    let parseData=await data.json()
    console.log(parseData);
    this.setState({article:parseData.articles})
    this.setState({
      page:this.state.page-1,
    });
    this.props.setProgress(100);
  }
  handleNextClick=async()=>{
    this.props.setProgress(10);
    if(this.state.page+1>Math.ceil(this.state.totalResults/10)){

    }else{
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=9233a67d6ea4441ab1ccc546866b05b7&page=${this.state.page+1}&pageSize=10`;
    let data=await fetch(url);
    let parseData=await data.json()
    console.log(parseData);
    this.setState({article:parseData.articles})
    this.setState({
      page:this.state.page+1,
    });
    this.props.setProgress(100);
  }
  }
  render() {
    
    return (
      <div className='container my-3'>
        <h2 className='text-center'>NewsMonkey -top headlines</h2>
        {this.state.loading && <Spinner />}
        
        <div className="row">
          {this.state.article.map((element)=>{
            return <div className="col-md-4" key={element.url}>
          <NewsItem title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt}/>
        </div>
          })}
        
        

        
        
        </div>
        <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1}type="button" class="btn btn-dark" onClick={this.handlePreviousClick}>&larr; Previous</button>
          <button  type="button" class="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
        </div>
        
      </div>
    )
  }
}

export default News
