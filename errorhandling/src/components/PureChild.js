import React, { PureComponent } from 'react'

export default class PureChild extends PureComponent {
  render() {
      console.log("PureComponent Rendered");
    return (
      <div>
        <h2>{this.props.a}</h2>
      </div>
    )
  }
}
