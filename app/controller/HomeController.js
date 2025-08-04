


class HomeController{
    async homepage(req,res){
      
    const banner_part=[{
        img:'https://img.freepik.com/free-vector/half-tone-blue-abstract-background-with-text-space_1017-41428.jpg?semt=ais_hybrid&w=740',
        heading:'My heading',
        paragraph:'Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea ut et est quaerat sequi nihil ut aliquam. Occaecati alias dolorem mollitia ut. Similique ea voluptatem. Esse doloremque accusamus repellendus deleniti vel. Minus et tempore modi architecto.'
      
    },{
        img:'https://plus.unsplash.com/premium_photo-1701590725747-ac131d4dcffd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2Vic2l0ZSUyMGJhbm5lcnxlbnwwfHwwfHx8MA%3D%3D',
        heading:'My heading_3',
        paragraph:'Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea ut et est quaerat sequi nihil ut aliquam. Occaecati alias dolorem mollitia ut. Similique ea voluptatem. Esse doloremque accusamus repellendus deleniti vel. Minus et tempore modi architecto.'
      
    },
{
        img:'https://img.freepik.com/free-vector/half-tone-blue-abstract-background-with-text-space_1017-41428.jpg?semt=ais_hybrid&w=740',
        heading:'My heading',
        paragraph:'Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea ut et est quaerat sequi nihil ut aliquam. Occaecati alias dolorem mollitia ut. Similique ea voluptatem. Esse doloremque accusamus repellendus deleniti vel. Minus et tempore modi architecto.'
      
    }]

        try{
            res.render('index',{banner_part})
        }catch(error){
            console.log('error');
            
        }
    }
    async aboutpage(req,res){
        try{
            res.render('about')
        }catch(error){
            console.log('error');
            
        }
    }

     async servicepage(req,res){

        const service=[
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            },
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            },
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            },
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            },
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            },
            {
                heading:'Lorem Ipsum',
                img:"",
                para:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis",
            }
            
        ]


        try{
            res.render('service',{service})
        }catch(error){
            console.log('error');
            
        }
    }

      async profoliopage(req,res){
        try{
            res.render('protfolio')
        }catch(error){
            console.log('error');
            
        }
    }

      async pricepage(req,res){
        try{
            res.render('price')
        }catch(error){
            console.log('error');
            
        }
    }

    async blogpage(req,res){
        try{
            res.render('blog')
        }catch(error){
            console.log('error');
            
        }
    }

     async contactpage(req,res){
        try{
            res.render('contact')
        }catch(error){
            console.log('error');
            
        }
    }
}


module.exports=new HomeController()