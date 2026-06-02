"use client"
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '/public/css/marqueeStyle.css';
const Breadc = (crumbs:any) => {
  const pathnames = location.pathname.split('/').filter(x => x);
  return (
    <div className="marquee-container" style={{ backgroundColor: 'black', opacity: '0.7', marginTop:'50px' }}>
      <div className="container" style={{ opacity: '0.5', backgroundColor: 'black', color: 'white', borderRadius: '10px', height: '50px' }}>
        {/* {crumbs.length > 0 ? (
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              {crumbs.crumbs.map(({ name, path }, key) => {
                return key + 1 === crumbs.length ? (
                  <li style={{ color: 'white' }} key={key} className="breadcrumb-item  active" aria-current="page">
                    {name}
                  </li>
                ) : (
                  <li style={{ color: 'white' }} key={key} className="breadcrumb-item">
                    <Link to={path}>{name}</Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null} */}
      </div>
      <div className="marquee-content">
        <img
          style={{ maxHeight: '80px', maxWidth: '80px' }}
          alt="Loading..."
          src="/images/main/logo.png"
          className="product-thumbnail"
        />
        <span style={{ fontSize: '14px' }}>
          {' '}
          {/* <Translate contentKey="global.companyMessage">company message</Translate>
           */}
           شرکت پیشروانرژی بهار اولین و بزرگترین تولید کننده دیزل ژنراتور در ایران
        </span>
      </div>
    </div>
  );
};

export default Breadc;
