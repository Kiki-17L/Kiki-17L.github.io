const MilkdownControl = createClass({
  handleInput: function(e) {
    console.log('MilkdownControl handleInput', e.detail.markdown)
    this.props.onInput(e.detail.markdown);
  },

  render: function() {
    var value = this.props.value;
    return h('div', {
      id: this.props.forID,
      className: this.props.classNameWrapper,
      value: value ? value : '',
      onInput: this.handleInput,
      ref: (el) => {
        if (!el || this._editor) return
        this._editor = window.initMilkdown(el, value || '')
        this._editor.onInput?.(this.handleInput)
      }
    });
  },
});


CMS.registerWidget('milkdown', MilkdownControl)
