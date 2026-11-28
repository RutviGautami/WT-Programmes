import React, { Component } from 'react';

export default class ClassComp extends Component {
  render() {
    const { title = 'Class Component (Separate File)' } = this.props;
    return (
      <div className="p-3 border rounded bg-light">
        <h6 className="text-primary mb-1">{title}</h6>
        <p className="mb-0">
          This class component is defined in <code>src/lab09/ClassComp.jsx</code> and linked into <code>Lab09App.jsx</code>.
        </p>
      </div>
    );
  }
}
