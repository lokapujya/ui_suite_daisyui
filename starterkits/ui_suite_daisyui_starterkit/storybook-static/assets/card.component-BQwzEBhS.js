import{D as i,l as s,c as r,a as d,i as o,b as l,B as c}from"./button.component-ATDJ9XFn.js";import"./index-Cun1SEai.js";import"./iframe-D-oRxLrq.js";const u={"card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"components/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"@ui_suite_daisyui_starterkit/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"@ui_suite_daisyui_starterkit/components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"@ui_suite_daisyui_starterkit/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"@ui_suite_daisyui_starterkit/components/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`},_={ui_suite_daisyui_starterkit:["/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components"]},b=r(u,_),n=s.createSynchronousEnvironment(b);d(n);o(n);class f{constructor(e){this.items=e}[Symbol.iterator](){let e=0;const a=this.items;return{next(){return e<a.length?{value:a[e++],done:!1}:{done:!0}}}}toString(){return this.items.join(`
`)}}function g(t={}){return t.attributes&&t.attributes.class&&(Array.isArray(t.attributes.class)||(t.attributes.class=[t.attributes.class])),t.attributes=new i(Object.entries(t.attributes??{})),Object.keys(t).forEach(e=>{Array.isArray(t[e])&&(t[e]=new f(t[e])),typeof t[e]=="function"&&(t[e]=t[e]())}),n.render("/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/card/card.twig",t)}const y={component:g,argTypes:{componentMetadata:{table:{disable:!0}},defaultAttributes:{table:{disable:!0}},variant:{control:"select",options:["default","side","responsive"]},heading_level:{title:"Heading level",type:"integer",enum:[2,3,4,5,6],"meta:enum":{2:"h2 (Default)",3:"h3",4:"h4",5:"h5",6:"h6"},control:"radio",options:[2,3,4,5,6]},image_bottom:{title:"Image bottom",description:"Do you want to display image at bottom of the card?",type:"boolean"},centered:{title:"Centered",description:"Do you want to display centered card body?",type:"boolean"},image_full:{title:"Image full",description:"Do you want to display image full?",type:"boolean"},actions_top:{title:"Actions top",description:"Do you want to display actions on top of the card body?",type:"boolean"},size:{title:"Size",description:"It is possible to set the size of cards.",type:"string",enum:["xs","sm","md","lg","xl"],"meta:enum":{xs:"Extra small",sm:"Small",md:"Medium",lg:"Large",xl:"Xlarge"},control:"radio",options:["xs","sm","md","lg","xl"]},border:{title:"Bordered?",description:"It is possible to set border of any card.",type:"string",enum:["border","dash"],"meta:enum":{border:"Default",dash:"Dash"},control:"radio",options:["border","dash"]},url:{title:"URL",description:"The card wrapper URL. Optional.",$ref:"ui-patterns://url"}},args:{defaultAttributes:[["data-component-id","ui_suite_daisyui_starterkit:card"]],componentMetadata:{path:"components/card",machineName:"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/card/card.component.yml",status:"stable",name:"Card",group:"Data display"},variant:"default",heading_level:3,image_bottom:!1,centered:!1,image_full:!0,actions_top:!1,size:"xs",border:"border",url:["URL","The card wrapper URL. Optional."],image:"in enim ullamco est ex",title:"officia dolore irure id",text:"eu laborum eiusmod sint adipisicing",actions:"commodo in ut"}},m={args:{defaultAttributes:[["data-component-id","ui_suite_daisyui_starterkit:card"]],componentMetadata:{path:"components/card",machineName:"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/card/card.component.yml",status:"stable",name:"Card",group:"Data display"},variant:"default",heading_level:3,image_bottom:!1,centered:!1,image_full:!0,actions_top:!1,size:"xs",border:"border",url:["URL","The card wrapper URL. Optional."],image:"in enim ullamco est ex",title:"officia dolore irure id",text:"eu laborum eiusmod sint adipisicing",actions:"commodo in ut"},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},x={args:{...m.args,variant:"default",border:"border",heading_level:2,attributes:{class:["bg-base-100","w-96"]},title:"Card title",text:"<p> A card component has a figure, a body part, and inside body there are title and actions parts </p>",actions:l.component({...c.args,variant:"primary",label:"Buy Now"})},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}};export{m as Basic,x as Border_border,y as default};
