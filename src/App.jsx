/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';

// const products = productsFromServer.map((product) => {
//   const category = null; // find by product.categoryId
//   const user = null; // find by category.ownerId

//   return null;
// });
const users = usersFromServer;
const categories = categoriesFromServer;
const products = productsFromServer;

export const App = () => {
  const [selectedUserId, setSelectedUserId] = useState(0);
  const [query, setQuery] = useState('');

  const getCategory = categoryId => categories.find(c => c.id === categoryId);
  const getUser = categoryId => {
    const category = getCategory(categoryId);

    return users.find(u => u.id === category.ownerId);
  };

  const filteredProducts = products.filter(product => {
    const user = getUser(product.categoryId);
    const showByUser = selectedUserId === 0 || user.id === selectedUserId;
    const showByQuery = product.name
      .toLowerCase()
      .includes(query.toLowerCase());

    return showByUser && showByQuery;
  });

  return (
    <div className="section">
      <div className="container">
        <h1 className="title" data-cy="PageTitle">
          Product Categories
        </h1>

        <nav className="panel" data-cy="FiltersPanel">
          <p className="panel-heading">Filters</p>

          <p className="panel-tabs has-text-weight-bold">
            <a
              href="#/"
              className={selectedUserId === 0 ? 'is-active' : ''}
              onClick={() => setSelectedUserId(0)}
              data-cy="FilterUser"
            >
              All
            </a>
            {users.map(user => (
              <a
                key={user.id}
                href="#/"
                className={selectedUserId === user.id ? 'is-active' : ''}
                onClick={() => setSelectedUserId(user.id)}
                data-cy="FilterUser"
              >
                {user.name}
              </a>
            ))}
          </p>

          <div className="panel-block" data-cy="SearchBlock">
            <p className="control has-icons-left has-icons-right">
              <input
                type="text"
                className="input"
                placeholder="Search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                data-cy="SearchInput"
              />
              <span className="icon is-left">
                <i className="fas fa-search" />
              </span>
              {query && (
                <span className="icon is-right">
                  <button
                    type="button"
                    className="delete"
                    onClick={() => setQuery('')}
                    data-cy="ClearSearch"
                  />
                </span>
              )}
            </p>
          </div>

          <div className="panel-block">
            <button
              type="button"
              className="button is-link is-outlined is-fullwidth"
              onClick={() => {
                setSelectedUserId(0);
                setQuery('');
              }}
              data-cy="ResetFilters"
            >
              Reset all filters
            </button>
          </div>
        </nav>

        <div className="box table-container">
          {filteredProducts.length === 0 && (
            <p data-cy="NoProducts">No products matching selected criteria</p>
          )}

          {filteredProducts.length > 0 && (
            <table
              data-cy="ProductTable"
              className="table is-striped is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>User</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => {
                  const category = getCategory(product.categoryId);
                  const user = getUser(product.categoryId);

                  return (
                    <tr key={product.id} data-cy="Product">
                      <td className="has-text-weight-bold" data-cy="ProductId">
                        {product.id}
                      </td>
                      <td data-cy="ProductName">{product.name}</td>
                      <td data-cy="ProductCategory">
                        {category.icon} - {category.title}
                      </td>
                      <td
                        className={
                          user.sex === 'm' ? 'has-text-link' : 'has-text-danger'
                        }
                        data-cy="ProductUser"
                      >
                        {user.name}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
