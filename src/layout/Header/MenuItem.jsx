import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const MenuItem = ({ item }) => {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();
  
  // Check if current path matches item path
  const isActive = location.pathname === item.path || 
                  (item.path !== "/" && location.pathname.startsWith(item.path));

  const showsubnav = () => {
    setShowMenu(!showMenu);
  };

  return (
    <li
      className={
        item.subItems.length > 0
          ? `menu-item-has-children ${showMenu ? "active" : ""}`
          : ""
      }
      style={{
        position: 'relative'
      }}
    >
      <Link 
        to={item.path} 
        className="cs-text_b_line"
        style={{
          color: isActive ? '#DC2626' : 'inherit',
          fontSize: '15px',
          fontWeight: '600',
          textDecoration: 'none',
          padding: '8px 0',
          position: 'relative',
          transition: 'all 0.3s ease',
          display: 'inline-block',
          letterSpacing: '0.3px',
          textTransform: 'uppercase',
          ...(isActive && {
            textShadow: '0 0 1px rgba(220, 38, 38, 0.4)'
          })
        }}
      >
        <span>{item.title}</span>
        {isActive && (
          <span style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            height: '2px',
            background: '#DC2626',
            transform: 'scaleX(1)',
            transformOrigin: 'left',
            transition: 'transform 0.3s ease'
          }}></span>
        )}
      </Link>
      {item.subItems.length > 0 && (
        <>
          <ul style={{
            position: 'absolute',
            top: '100%',
            left: '0',
            background: 'white',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            borderRadius: '8px',
            padding: '10px 0',
            minWidth: '200px',
            opacity: showMenu ? 1 : 0,
            visibility: showMenu ? 'visible' : 'hidden',
            transform: showMenu ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.3s ease',
            zIndex: 100
          }}>
            {item.subItems.map((subItem, subIndex) => (
              <li key={subIndex} style={{
                padding: '0 20px'
              }}>
                <Link 
                  to={subItem.path} 
                  className="cs-text_b_line"
                  style={{
                    display: 'block',
                    padding: '8px 0',
                    color: '#333',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    borderBottom: '1px solid #f5f5f5'
                  }}
                >
                  <span>{subItem.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <span
            className={`cs_munu_dropdown_toggle ${showMenu ? "active" : ""}`}
            onClick={showsubnav}
            style={{
              display: 'inline-block',
              marginLeft: '5px',
              transition: 'all 0.3s ease',
              transform: showMenu ? 'rotate(180deg)' : 'rotate(0)'
            }}
          ></span>
        </>
      )}
    </li>
  );
};

export default MenuItem;
