export type Article = {
  blogId: string;
  blog_title: string;
  blog_subtitle: string;
  date_added: string;
  blogcover: string;
  addedby: string;
  }
  export type Category = {
    categoryid: string;
    categorytitle: string;
    categorytype: string;
    categorydesc: string;
  }
  export type Awards = {
    awardo: number;
    awawrdno: string;
    awardtitle: string;
    awardlocation: string;
    awardtdate: string;
    awardslogan: string;
    awardimage: string;
    category: Category[];
  }

  export type ArticleDetail = {
    blogId: string;
    blog_title: string;
    blog_subtitle: string;
    date_added: string;
    blogcover: string;
    addedby: string;
    blogdesc:string;
    blogcount:number;
    catname:string;
    }
  export type ArticleCategory = {
    catno: string;
    catname: string;
  
  }
export type Magazines = {
  magazineno: string;
  magazinename: string;
  magazinecover: string;
  magazinefile: string;
}


export type ParternData = {
  parternsname: string;
  parternlogo: string;

}
export type Events = {
  eventno: string;
  eventtitle: string;
  eventlocation: string;
  eventdate: string;
  eventtime: string;
  eventsubtitle: string;
  eventimage: string;
}
export type EventTicket = {
  etickId: string;
  eticketname:string;
  eprice:string;
  eticketnumber:string;
}
export type EventDetail = {
  eventno: string;
  eventtitle: string;
  eventlocation: string;
  eventdate: string;
  eventtime: string;
  eventsubtitle: string;
  eventimage: string;
  eventdesc:string;
  eventicket : EventTicket[];
  eventcount: number;
}
  export type ArticleTag = {
    catno: string;
    catname: string;
    article: Article[];
  }
  export type AdsData = {
    adsownername: string;
    adsimage: string;
    adslink: string;
  }


  
  export type Requirment = {
    requirement: string;
    reqslag: string;
    requirementdesc : string;


  }
  export type Criterial = {
    criterial: string;
    critslag:string;
    criterialdesc : string;

  }
  export type Subcategory = {
    subcatslag:string;
    subcattitle: string;
    subcatdesc : string;


  }
  export type MainCategoryDetails = {
    catego : number;   
    awardo : number;
    categorytitle: string;
    categoryid: string;
    categorytype : string;
    categorydesc: string;
    //categorystatus: string;
    requirement: Requirment[];
    criterial: Criterial[];
    subcategory: Subcategory[];

  }
  