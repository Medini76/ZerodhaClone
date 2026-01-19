import React from 'react'

function Universe() {
    return (
         <div className='container mt-5'>
          
        <div className='row text-center'>
          <h1>The Zerodha Universe</h1>
          <p>Extend your trading and investment experience even further with our partner platforms

</p>
        <div className='col-4 p-3 mt-5 '>
          <img style={{width:"80%", margin:"0 auto"}} src="media\images\zerodhaFundhouse (1).png"/>
          <p className='text-small text-muted mt-3'>Out asset management venture that</p>
        </div>
         <div className='col-4 p-3 mt-5 '>
          <img src="media\images\sensibullLogo (1).svg"/>
          <p className='text-small text-muted mt-3'>OPtions trading platform that lets you create strategies , analyze positions, and examine data points like open interest, FII/DII, and more</p>
        </div>
         <div className='col-4 p-3 mt-5 '>
          <img src="media\images\goldenpiLogo (1).png"/>
          <p className='text-small text-muted mt-3'>Bonds trading platform</p>
        </div>
         <div className='col-4 p-3 mt-5 '>
          <img  style={{width:"60%", margin:"0 auto"}}src="media\images\streakLogo (1).png"/>
          <p className='text-small text-muted mt-3'>Systematic trading platform that allows you to create and backtest strategies without coding</p>
        </div>
         <div className='col-4 p-3 mt-5 '>
          <img src="media\images\smallcaseLogo (1).png"/>
          <p className='text-small text-muted mt-3'>Thematic investing platform that helps you in invest in diversified baskets of stocks on ETFs.</p>
        </div>
         <div className='col-4 p-3 mt-5 '>
          <img  style={{width:"40%", margin:"0 auto"}} src="media\images\dittoLogo (1).png"/>
          <p className='text-small text-muted mt-3'>Personalized advice on life and health insurance. No spam aand no mis-selling</p>
        </div>
         <button className='p-2 btn btn-primary fs-5 mb-5 ' style={{width:"20%", margin:"0 auto"}}>Signup now</button>
       
        </div>
      </div>
      );
}

export default Universe;